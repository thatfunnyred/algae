function sortArray(unsortedArray: number[], sortingAlgorithm: string) {
    switch(sortingAlgorithm) {
        case "bubble-sort":
            return generateBubbleSort(unsortedArray);
        case "selection-sort":
            return generateSelectionSort(unsortedArray);
        case "insertion-sort":
            return generateInsertionSort(unsortedArray);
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

    return [steps, pointerSteps, texts];
}

function generateSelectionSort(unsortedArray: number[]) {
    let currentSorted = 0;
    let duplicateArray: number[] = [...unsortedArray];
    let steps: number[][] = [[...duplicateArray]];
    let pointerSteps: number[] = [1];
    let texts: string[] = ["step 0"];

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

    return [steps, pointerSteps, texts];
}

function generateInsertionSort(unsortedArray: number[]) {
    let duplicateArray: number[] = [...unsortedArray];
    let steps: number[][] = [[...duplicateArray]];
    let pointerSteps: number[] = [1];
    let texts: string[] = ["step 0"];
    let sorted: boolean = false;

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
    

    return [steps, pointerSteps, texts];
}

export { sortArray }