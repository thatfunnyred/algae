function sortArray(unsortedArray: number[], sortingAlgorithm: string) {
    switch(sortingAlgorithm) {
        case "bubble-sort":
            return generateBubbleSort(unsortedArray);
        case "selection-sort":
            return generateSelectionSort(unsortedArray);
        case "insertion-sort":
            return generateInsertionSort(unsortedArray);
        case "eff-insertion-sort":
            return generateEffectiveInsertionSort(unsortedArray);
        default:
            return generateBubbleSort(unsortedArray);
    }
}

function generateBubbleSort(unsortedArray: number[]) {
    let duplicateArray: number[] = [...unsortedArray];
    let steps: number[][] = [[...duplicateArray]];
    let pointerSteps: number[] = [1];
    let texts: string[] = ["step 0"];
    let sorted: boolean = false;
    let startTime = performance.now();
    let timeTaken = 0;

    while(!sorted)
    {
        sorted = true;

        for(let i = 0; i < duplicateArray.length - 1; i++) {
            const num1 = duplicateArray[i];
            const num2 = duplicateArray[i + 1];
            if(num1 > num2) {
                duplicateArray[i] = num2;
                duplicateArray[i + 1] = num1;

                sorted = false;
                texts.push(`${num1} > ${num2}, swap!`);
            }else {
                texts.push(`${num1} <= ${num2}, don't swap!`);
            }

            steps.push([...duplicateArray]);
            pointerSteps.push(i + 1);
        }
    }

    timeTaken = (performance.now() - startTime) / 1000;

    return [steps, pointerSteps, texts, timeTaken];
}

function generateSelectionSort(unsortedArray: number[]) {
    let currentSorted = 0;
    let duplicateArray: number[] = [...unsortedArray];
    let steps: number[][] = [[...duplicateArray]];
    let pointerSteps: number[] = [1];
    let texts: string[] = ["step 0"];
    let startTime = performance.now();
    let timeTaken = 0;

    while(currentSorted < unsortedArray.length) {
        let minIndex = currentSorted;

        for(let i = currentSorted + 1; i < unsortedArray.length; i++) {
            if(duplicateArray[i] < duplicateArray[minIndex]) {
                minIndex = i;
            }
        }

        if(minIndex !== currentSorted) {
            const num1: number = duplicateArray[currentSorted];
            const num2: number = duplicateArray[minIndex];

            duplicateArray[currentSorted] = num2;
            duplicateArray[minIndex] = num1;
        }

        steps.push([...duplicateArray]);
        pointerSteps.push(currentSorted + 1);
        texts.push(`Current sorted index: ${currentSorted}, min index: ${minIndex}`);

        currentSorted++;
    }

    timeTaken = (performance.now() - startTime) / 1000;

    return [steps, pointerSteps, texts, timeTaken];
}

function generateInsertionSort(unsortedArray: number[]) {
    let duplicateArray: number[] = [...unsortedArray];
    let steps: number[][] = [[...duplicateArray]];
    let pointerSteps: number[] = [1];
    let texts: string[] = ["step 0"];
    let sorted: boolean = false;
    let startTime = performance.now();
    let timeTaken = 0;

    while(!sorted) {
        sorted = true;

        for(let i = 1; i < unsortedArray.length; i++) {

            let correctIndex = i;
            for(let j = i - 1; j >= 0; j--) {
                if(duplicateArray[j] > duplicateArray[i]) {
                    sorted = false;
                    
                    correctIndex = j;
                }
            }

            if(correctIndex != i) {
                const num1 = duplicateArray[i];
                const num2 = duplicateArray[correctIndex];
                
                duplicateArray[i] = num2;
                duplicateArray[correctIndex] = num1;
            }

            steps.push([...duplicateArray]);
            pointerSteps.push(i + 1);
            texts.push(`Current sorted index: ${i}, min index: ${correctIndex}`);
        }
    }

    timeTaken = (performance.now() - startTime) / 1000;

    return [steps, pointerSteps, texts, timeTaken];
}

function generateEffectiveInsertionSort(unsortedArray: number[]) {
    let duplicateArray: number[] = [...unsortedArray];
    let steps: number[][] = [[...duplicateArray]];
    let pointerSteps: number[] = [1];
    let texts: string[] = ["step 0"];
    let sorted: boolean = false;
    let startTime = performance.now();
    let timeTaken = 0;

    let num = 0;
    while(!sorted) {
        sorted = true;


        for(let i = 1 + num; i < unsortedArray.length; i++) {

            let correctIndex = i;
            for(let j = i - 1; j >= 0; j--) {
                if(duplicateArray[j] > duplicateArray[i]) {
                    sorted = false;
                    
                    correctIndex = j;
                }
            }

            if(correctIndex != i) {
                const num1 = duplicateArray[i];
                const num2 = duplicateArray[correctIndex];
                
                duplicateArray[i] = num2;
                duplicateArray[correctIndex] = num1;
            }

            steps.push([...duplicateArray]);
            pointerSteps.push(i + 1);
            texts.push(`Current sorted index: ${i}, min index: ${correctIndex}`);
        }

        num++;
    }
    
    timeTaken = (performance.now() - startTime) / 1000;

    return [steps, pointerSteps, texts, timeTaken];
}

export { sortArray }