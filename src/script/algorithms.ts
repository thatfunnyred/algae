import { isSorted, randomiseArray } from "../script/utils";

function sortArray(unsortedArray: number[], sortingAlgorithm: string) {
    switch(sortingAlgorithm) {
        case "selection-sort":
            return generateSelectionSort(unsortedArray);
        case "insertion-sort":
            return generateInsertionSort(unsortedArray);
        case "eff-insertion-sort":
            return generateEffectiveInsertionSort(unsortedArray);
        case "eff-bubble-sort":
            return generateEffectiveBubbleSort(unsortedArray);
        case "quick-sort":
            return generateQuickSort(unsortedArray);
        case "bogo-sort":
            return generateBogoSort(unsortedArray);
        case "custom":
            return window.generateSort(unsortedArray);
            break;
        case "bubble-sort":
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

function generateEffectiveBubbleSort(unsortedArray: number[]) {
    let duplicateArray: number[] = [...unsortedArray];
    let steps: number[][] = [[...duplicateArray]];
    let pointerSteps: number[] = [1];
    let texts: string[] = ["step 0"];
    let sorted: boolean = false;
    let startTime: number = performance.now();
    let timeTaken: number = 0;
    let num: number = 0;

    while(!sorted)
    {
        sorted = true;

        for(let i = 0; i < duplicateArray.length - 1 - num; i++) {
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

        num++;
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
    let startTime: number = performance.now();
    let timeTaken: number = 0;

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
    let startTime: number = performance.now();
    let timeTaken: number = 0;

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
    let startTime: number = performance.now();
    let timeTaken: number = 0;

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

function generateBogoSort(unsortedArray: number[]) {
    let duplicateArray: number[] = [...unsortedArray];
    let steps: number[][] = [[...duplicateArray]];
    let pointerSteps: number[] = [1];
    let texts: string[] = ["step 0"];
    let sorted: boolean = false;
    let startTime: number = performance.now();
    let timeTaken: number = 0;

    let num = 0;
    while(!sorted && num < 500) {

        duplicateArray = randomiseArray(duplicateArray);
        sorted = isSorted(duplicateArray);

        steps.push([...duplicateArray]);
        pointerSteps.push(1);
        texts.push(`Randomised`);

        num++;
    }
    
    timeTaken = (performance.now() - startTime) / 1000;

    return [steps, pointerSteps, texts, timeTaken];
}

function generateQuickSort(unsortedArray: number[]) {
    let duplicateArray: number[] = [...unsortedArray];
    let steps: number[][] = [[...duplicateArray]];
    let pointerSteps: number[] = [1];
    let texts: string[] = ["step 0"];
    let startTime: number = performance.now();
    let timeTaken: number = 0;

    const pivotIndex: number = Math.floor(Math.random() * unsortedArray.length);
    const pivot = unsortedArray[pivotIndex];

    let left: number[] = [];
    let right: number[] = [];

    for(let i = 0; i < unsortedArray.length; i++) {
        if(unsortedArray[i] < pivot) left.push(unsortedArray[i]);
        if(unsortedArray[i] > pivot) right.push(unsortedArray[i]);
    }

    duplicateArray = [...left, pivot, ...right];
    steps.push([...duplicateArray]);
    pointerSteps.push(1);
    texts.push(`Pivot: ${pivot}`);

    const [lefts]: any = left.length <= 1 ? [[left]] : generateQuickSort(left);
    const [rights]: any = right.length <= 1 ? [[right]] : generateQuickSort(right);

    let num = 0;
    while(lefts.length > num || rights.length > num) {
        const leftNode: number[] = lefts.length > num ? lefts[num] : lefts[lefts.length - 1];
        const rightNode: number[] = rights.length > num ? rights[num] : rights[rights.length - 1];

        duplicateArray = [...leftNode, pivot, ...rightNode];
        steps.push([...duplicateArray]);
        pointerSteps.push(1);
        texts.push(`Left Pivot: ${pivot}`);

        num++;
    }
    
    timeTaken = (performance.now() - startTime) / 1000;

    return [steps, pointerSteps, texts, timeTaken];
}

export { sortArray }