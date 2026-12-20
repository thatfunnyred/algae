import { useEffect, useRef, useState } from "react";
import "../styles/home-styles.css"
import "../styles/logo-style.css"
import { generateRandomArray, getAlgorithmExplanation } from "../script/data";
import { sortArray } from "../script/algorithms";

import Editor from "@monaco-editor/react";

declare global {
  interface Window {
    generateSort: (unsortedArray: number[]) => void;
  }
}

export default function HomePage() {
    const lengthRef = useRef<HTMLInputElement>(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [UNSORTED_ARRAY, SET_UNSORTED_ARRAY] =
        useState<number[]>(generateRandomArray(10));

    const [STEPS, SET_STEPS] = useState<number[][]>([]);
    const [POINTER_STEPS, SET_POINTER_STEPS] = useState<number[]>([]);  
    const [timeTaken, setTimeTaken] = useState<number>(0);
    const [TEXTS, SET_TEXTS] = useState<string[]>([]);  
    const [running, setRunning] = useState<boolean>(false);
    const [currentArray, setCurrentArray] = useState<number[]>(UNSORTED_ARRAY);
    const [algoExplanation, setAlgoExplanation] = useState<string[]>([]);
    const [exampleSteps, setExampleSteps] = useState<number[][]>([]);
    const [currentTabSelect, setCurrentTabSelect] = useState<string>("explain");
    const [currentAlgo, setCurrentAlgo] = useState<string>("");

    const [code, setCode] = useState("");
    const [bashOutput, setBashOutput] = useState("");

    const loadCustomFunction = () => {
        try {
            const value = localStorage.getItem("custom-code") ?? "";

            const executeCode = new Function(`
                ${value}

                if (typeof generateSort !== "function") {
                    throw new Error("generateSort() function not found");
                }

                return generateSort;
            `);

            const generateSort = executeCode();

            const testResult = generateSort([...UNSORTED_ARRAY]);

            if (!Array.isArray(testResult) || testResult.length === 0 || !testResult.every((step: any) => Array.isArray(step) && step.every((num: any) => typeof num === "number"))) {
                setBashOutput("Invalid sorting steps returned");
                throw new Error("Invalid sorting steps returned");
            }
            
            window.generateSort = generateSort;
            
            return testResult;
            
        } catch (error) {
            delete (window as any).generateSort;
            
            console.error("Custom algorithm error: ", error);
            setBashOutput("Custom algorithm error: " + error);

            return null;
        }
    }

    useEffect(() => {
        const algorithmSelect = document.getElementById("algorithm-select") as HTMLSelectElement;
        const [explanation, exampleSteps, algoCode]: any = getAlgorithmExplanation(algorithmSelect.value);
        setAlgoExplanation(explanation);
        setExampleSteps(exampleSteps);
        setCode(algoCode);
    }, []);

    useEffect(() => {
        const newArray: number[] = [...UNSORTED_ARRAY];

        setRunning(false);
        setCurrentStep(0);
        setCurrentArray(newArray);

        let algoSteps: any = [];
        if(getCurrentAlgo() != "custom") {
            const [steps, pointerSteps, texts, timeTaken]: any = sortArray([...currentArray], getCurrentAlgo());
            
            SET_POINTER_STEPS(pointerSteps);
            SET_TEXTS(texts);
            setTimeTaken(timeTaken);
            algoSteps = steps;
        }else{
            SET_POINTER_STEPS([]);
            SET_TEXTS([]);
            setTimeTaken(0);
            algoSteps = sortArray(currentArray, "custom");
        }
        
        SET_STEPS(algoSteps);
    }, [UNSORTED_ARRAY]);

    useEffect(() => {
        if (!running) return;

        const intervalId = setInterval(() => {
            setCurrentStep(prev => {
                if (prev + 1 >= STEPS.length) {
                    setRunning(false);
                    return prev;
                }

                return prev + 1;
            });
        }, 100);

        return () => clearInterval(intervalId);
    }, [running, STEPS]);

    useEffect(() => {
        if (STEPS.length > 0) {
            setCurrentArray(STEPS[currentStep]);

            const pointer = document.getElementById("current-pointer");
            if (pointer) {
                pointer.style.left = `calc((100% - 36px) * ${POINTER_STEPS[currentStep] / UNSORTED_ARRAY.length} + 18px - (100% - 36px) / ${2 * UNSORTED_ARRAY.length})`;
                // pointer.style.bottom = `calc(80% * ${currentArray[POINTER_STEPS[currentStep]] / UNSORTED_ARRAY.length})`;
            }
            
            const pointerText = document.getElementById("pointer-text");
            if (pointerText && getCurrentAlgo() != "custom") {
                pointerText.textContent = TEXTS[currentStep];
            }

            const popSound = document.getElementById("pop-audio-player") as HTMLAudioElement;
            popSound.play();
        }
    }, [currentStep, STEPS]);

    const handleNextStep = () => {
        setCurrentStep(prev =>
            Math.min(prev + 1, STEPS.length - 1)
        );

        const clickSound = document.getElementById("click-audio-player") as HTMLAudioElement;
        clickSound.play();
    };

    const handlePrevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 0));

        const clickSound = document.getElementById("click-audio-player") as HTMLAudioElement;
        clickSound.play();
    };

    const handlePlay = () => {
        if (getCurrentAlgo() === "custom") {
            const algoSteps = loadCustomFunction();

            if (!algoSteps) {
                setRunning(false);
                SET_STEPS([]);
                return;
            }

            SET_STEPS(algoSteps);
            setCurrentStep(0);
        }

        setRunning(prev => !prev);

        const clickSound = document.getElementById("click-audio-player") as HTMLAudioElement;
        clickSound.play();
    };

    const handleShuffle = () => {
        const length = parseInt(lengthRef.current?.value ?? "10");
        const randomArray  = generateRandomArray(length);
        SET_UNSORTED_ARRAY(randomArray);

        setCurrentArray(randomArray);
        setCurrentStep(0);
        setRunning(false);

        const clickSound = document.getElementById("click-audio-player") as HTMLAudioElement;
        clickSound.play();
    };

    const handleAlgorithmChange = () => {
        const algorithmSelect = document.getElementById("algorithm-select") as HTMLSelectElement;
        const algo = algorithmSelect.value;
        
        const [explanation, exampleSteps, algoCode]: any = getAlgorithmExplanation(algo);
        setAlgoExplanation(explanation);
        setExampleSteps(exampleSteps);
        setCode(algoCode);
        setCurrentAlgo(algo);
        
        setCurrentStep(0);
        setRunning(false);
        setCurrentArray(currentArray);
        
        let algoSteps: any = [];
        if(getCurrentAlgo() != "custom") {
            const [steps, pointerSteps, texts, timeTaken]: any = sortArray(currentArray, algo);
            
            SET_POINTER_STEPS(pointerSteps);
            SET_TEXTS(texts);
            setTimeTaken(timeTaken);
            algoSteps = steps;
        }else{
            algoSteps = sortArray(currentArray, "custom");
        }
        
        SET_STEPS(algoSteps);
    };

    const handleTabSelectChange = (tab: string) => {
        const selectTabExplain = document.getElementById("tab-select-explain");
        const selectTabCode = document.getElementById("tab-select-code");
        switch(tab)
        {
            case "explain":
                selectTabExplain?.classList.add("tab-select-active");
                selectTabCode?.classList.remove("tab-select-active");
                break;
            case "code":
                selectTabCode?.classList.add("tab-select-active");
                selectTabExplain?.classList.remove("tab-select-active");
                break;
            default: 
                break;
        }

        setCurrentTabSelect(tab);
    }

    const updateCustomCode = (value: string) => {
        if(getCurrentAlgo() != "custom") return;
        
        setCode(value);

        localStorage.setItem("custom-code", value);
    }

    const handleResetCode = () => {
        if(getCurrentAlgo() != "custom") return;
        const algoCode = `function generateSort(unsortedArray) {
    let steps = []; // stores all the individual steps taken by the algorithm.
    steps.push([...unsortedArray]); // pushing the initial array for the first step.

    // run your sorting code and push the updated array to steps with every step taken

    return steps;
}`
        
        setCode(algoCode);

        localStorage.setItem("custom-code", algoCode);
    }

    const getCurrentAlgo = (): string => {
        return currentAlgo;
    }

    return (
        <div id="home-page-container">
            <audio id="pop-audio-player" src="/sfx/pop.mp3"></audio>
            <audio id="click-audio-player" src="/sfx/click.mp3"></audio>

            <div id="logo-container">
                <div id="line-1" className="line" />
                <div id="line-2" className="line" />
                <div id="line-3" className="line" />
                <div id="line-4" className="line" />
                <div id="line-5" className="line" />
                
                <div id="line-6" className="line" />

                <div id="line-7" className="line" />
                <div id="line-8" className="line" />
                <div id="line-9" className="line" />
                <div id="line-10" className="line" />
                <div id="line-11" className="line" />

                <div id="line-12" className="line" />
                <div id="line-13" className="line" />
                <div id="line-14" className="line" />
                <div id="line-15" className="line" />
                <div id="line-16" className="line" />

                <div id="line-17" className="line" />
                <div id="line-18" className="line" />
                <div id="line-19" className="line" />
                <div id="line-20" className="line" />
                <div id="line-21" className="line" />
            </div>

            <div id="home-page-content">
                <div id="home-page-left">

                    {/* display for the list to be sorted */}
                    <div id="top-bar-container">
                        <select id="algorithm-select" onChange={handleAlgorithmChange}>
                            <option value="bubble-sort">Bubble Sort</option>
                            <option value="eff-bubble-sort">Effective Bubble Sort</option>
                            <option value="selection-sort">Selection Sort</option>
                            <option value="insertion-sort">Insertion Sort</option>
                            <option value="eff-insertion-sort">Effective Insertion Sort</option>
                            <option value="bogo-sort">Bogo Sort</option>
                            <option value="quick-sort">Quick Sort</option>
                            <option value="custom">Custom</option>
                        </select>

                        <div id="display-time-taken">{(Number(timeTaken)).toFixed(8)} ms</div>
                    </div>

                    <div id="display">

                        <div id="current-pointer">
                            <div id="pointer-text"></div>
                            <div id="pointer-triangle">{">"}</div>
                        </div>

                        {currentArray.map((value: number, key: number) => (
                            <div className="data-rod-container" key={key} style={{width: `calc(100% / ${UNSORTED_ARRAY.length})`, fontSize: `calc(400px * ${1 / UNSORTED_ARRAY.length})`}}> 
                                {value}
                                <div key={key} className="data-rods" style={{height: `calc(80% * ${value}/${UNSORTED_ARRAY.length})`}}></div>
                            </div>
                        ))}
                    </div>

                    {/* buttons to control the sorting. */}
                    <div id="controls">
                        <div>
                            <button id="init-btn" onClick={handlePlay}>{running ? "pause" : "play"}</button>
                            <button id="prev-step-btn" onClick={handlePrevStep}>{"<"}</button>
                            <button id="next-step-btn" onClick={handleNextStep}>{">"}</button>
                        </div>
                        
                        <div>
                            <input ref={lengthRef} id="data-length" type="range" name="speed" defaultValue={10} min="5" max="100" step="5" onChange={handleShuffle} />
                            <button id="shuffle-btn" onClick={handleShuffle}>
                                <svg fill="#000000" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M7.94.56a8.05 8.05 0 0 1 6.82 3.64V1.55H16V5a1.16 1.16 0 0 1-1.15 1.15h-3.44V4.9h2.32a6.79 6.79 0 0 0-5.79-3.1A6.48 6.48 0 0 0 1.24 8a6.48 6.48 0 0 0 6.7 6.2 6.48 6.48 0 0 0 6.7-6.2h1.24a7.71 7.71 0 0 1-7.94 7.44A7.71 7.71 0 0 1 0 8 7.71 7.71 0 0 1 7.94.56z"/></svg>
                            </button>
                        </div>

                    </div>
                </div>
                <div id="home-page-right">
                    <div id="tab-select-container">
                        <div id="tab-select-explain" className="tab-select-active" onClick={() => { handleTabSelectChange("explain") }}>EXPLAIN</div>
                        <div id="tab-select-code" onClick={() => { handleTabSelectChange("code") }}>CODE</div>
                        
                        {currentAlgo == "custom" && <div id="code-reset-btn" onClick={handleResetCode}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z"/></svg></div>}
                    </div>
                    <div id="right-container">
                        {currentTabSelect == "explain" ? 
                            <div id="explanation-container">
                                <div id="explanation-title">Explanation</div>
                                    {algoExplanation.map((step: string, key: number) => (
                                        <div key={key} className="explanation-step"><strong style={{fontWeight: 900}}>{key + 1 + `)`}</strong> {step}</div>
                                    ))}
                                    <div id="example-step-container">
                                        {exampleSteps.map((step: number[], key: number) => (
                                            <>
                                                <div key={key} className="example-step">
                                                    {step.map((num: number, key: number) => (
                                                        <div className="example-step-value" key={key}>{num}</div>
                                                    ))}
                                                </div>

                                                {key % 2 == 0 && <div key={key + 1} className="example-step-arrow">{`---------->`}</div>}
                                            </>
                                        ))}
                                </div>
                            </div> :
                            <div id="code-container">
                                <h1 id="language-title">Javascript</h1>
                                <Editor
                                    height="376px"
                                    language="javascript"
                                    theme="vs-dark"
                                    value={code}
                                    onChange={(value) => updateCustomCode(value || "")}
                                    options={{
                                        minimap: { enabled: false },
                                        fontSize: 16,
                                        automaticLayout: true,
                                        wordWrap: "off",
                                        lineNumbers: "on",
                                        readOnly: currentAlgo == "custom" ? false : true
                                    }}
                                />
                                <div id="code-separator"></div>
                                <h1 id="console-title">Console</h1>
                                <Editor
                                    height="156px"
                                    language="bash"
                                    value={bashOutput}
                                    theme="vs-dark"
                                    options={{
                                        minimap: { enabled: false },
                                        fontSize: 16,
                                        automaticLayout: true,
                                        wordWrap: "on",
                                        lineNumbers: "off",
                                        readOnly: true
                                    }}>

                                </Editor>
                            </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
}