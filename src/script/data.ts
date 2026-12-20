function generateRandomArray(length: number) {

    let randomArray: number[] = [];
    for(let i = 1; i <=                                                                                                                                                                                                                                                                                           length; i++) {
        randomArray.push(i);
    }

    for(let i = 0; i < length * 2; i++) {
        const index1 = Math.floor(Math.random() * length);
        const index2 = Math.floor(Math.random() * length);

        const num1 = randomArray[index1];
        const num2 = randomArray[index2];

        randomArray[index1] = num2;
        randomArray[index2] = num1;
    }

    return randomArray;
}

function getAlgorithmExplanation(algorithm: string) {
    let explanation: string[] = [];
    let exampleSteps: number[][] = [];
    let algoCode: string = "";

    switch(algorithm) {
        case "selection-sort":
            explanation = [
                "Find the smallest element and swap it with the first element. This way we get the smallest element at its correct position.",
                "Then find the smallest among remaining elements (or second smallest) and swap it with the second element.",
                "We keep doing this until we get all elements moved to correct position."
            ];

            exampleSteps = [
                [2, 3, 1],
                [1, 3, 2],
                [1, 3, 2],
                [1, 2, 3]
            ];

            algoCode = `function generateSelectionSort(unsortedArray) {
    let currentSorted = 0;
    let duplicateArray = [...unsortedArray];

    while(currentSorted < unsortedArray.length) {
        let minIndex = currentSorted;

        for(let i = currentSorted + 1; i < unsortedArray.length; i++) {
            if(duplicateArray[i] < duplicateArray[minIndex]) {
                minIndex = i;
            }
        }

        if(minIndex !== currentSorted) {
            const num1 = duplicateArray[currentSorted];
            const num2 = duplicateArray[minIndex];

            duplicateArray[currentSorted] = num2;
            duplicateArray[minIndex] = num1;
        }

        currentSorted++;
    }

    return [...duplicateArray];
}`;
            break;
        case "insertion-sort":
            explanation = [
                "Start with the second element as the first element is assumed to be sorted.",
                "Compare the second element with the first if the second is smaller then swap them.",
                "Move to the third element, compare it with the first two, and put it in its correct position.",
                "Repeat until the entire array is sorted."
            ];

            exampleSteps = [
                [2, 3, 1],
                [2, 3, 1],
                [2, 3, 1],
                [1, 3, 2],
                [1, 3, 2],
                [1, 2, 3]
            ];

            algoCode = `function generateInsertionSort(unsortedArray) {
    let duplicateArray = [...unsortedArray];
    let sorted = false;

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
        }
    }

    return [...duplicateArray];
}`;
            break;
        case "eff-insertion-sort":
            explanation = [
                "Start with the second element as the first element is assumed to be sorted.",
                "Compare the second element with the first if the second is smaller then swap them.",
                "Move to the third element, compare it with the first two, and put it in its correct position.",
                "Repeat until the entire array is sorted.",
                "In the next run, start with the third element, i.e. array[1 + no. of runs]."
            ];

            exampleSteps = [
                [2, 3, 1],
                [2, 3, 1],
                [2, 3, 1],
                [1, 3, 2],
                [1, 3, 2],
                [1, 2, 3]
            ];

            algoCode = `function generateEffectiveInsertionSort(unsortedArray) {
    let duplicateArray = [...unsortedArray];
    let sorted = false;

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
        }

        num++;
    }

    return [...duplicateArray];
}`;
            break;
        case "eff-bubble-sort":
            explanation = [
                "Sorts the array using multiple passes. After the first pass, the maximum goes to end (its correct position). Same way, after second pass, the second largest goes to second last position and so on.",
                "In every pass, process only those that have already not moved to correct position. After k passes, the largest k must have been moved to the last k positions.",
                "In a pass, we consider remaining elements and compare all adjacent and swap if larger element is before a smaller element. If we keep doing this, we get the largest (among the remaining elements) at its correct position.",
                "Reduce the final iteration by no. of runs performed."
            ];

            exampleSteps = [
                [2, 3, 1],
                [2, 1, 3],
                [2, 1, 3],
                [1, 2, 3]
            ];

            algoCode = `function generateEffectiveBubbleSort(unsortedArray) {
    let duplicateArray = [...unsortedArray];
    let sorted = false;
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
            }
        }

        num++;
    }

    return [...duplicateArray];
}`;
            break;
        case "bogo-sort":
            explanation = [
                "It throws the number randomly.",
                "Check whether the number is sorted or not.",
                "If sorted then return the sorted array.",
                "Otherwise it again generate another randomization of the numbers until the array is sorted."
            ];

            exampleSteps = [
                [2, 3, 1],
                [1, 3, 2],
                [2, 1, 3],
                [1, 2, 3]
            ];

            algoCode = `function generateBogoSort(unsortedArray) {
    let duplicateArray = [...unsortedArray];
    let sorted = false;

    let num = 0;
    while(!sorted && num < 500) {

        duplicateArray = randomiseArray(duplicateArray);
        sorted = isSorted(duplicateArray);

        num++;
    }

    return [steps, pointerSteps, texts];
}`;
            break;
         case "quick-sort":
            explanation = [
                "Select an element from the array as the pivot. The choice of pivot can vary (e.g., first element, last element, random element, or median).",
                "Re arrange the array around the pivot. After partitioning, all elements smaller than the pivot will be on its left, and all elements greater than the pivot will be on its right.",
                "Recursively apply the same process to the two partitioned sub-arrays.",
                "The recursion stops when there is only one element left in the sub-array, as a single element is already sorted."
            ];

            exampleSteps = [
                [2, 3, 1],
                [2, 1, 3],
                [2, 1, 3],
                [1, 2, 3]
            ];

            algoCode = `function generateQuickSort(unsortedArray) {
    let duplicateArray = [...unsortedArray];

    const pivotIndex = Math.floor(Math.random() * unsortedArray.length);
    const pivot = unsortedArray[pivotIndex];

    let left = [];
    let right = [];

    for(let i = 0; i < unsortedArray.length; i++) {
        if(unsortedArray[i] < pivot) left.push(unsortedArray[i]);
        if(unsortedArray[i] > pivot) right.push(unsortedArray[i]);
    }

    duplicateArray = [...left, pivot, ...right];

    const [lefts] = left.length <= 1 ? [[left]] : generateQuickSort(left);
    const [rights] = right.length <= 1 ? [[right]] : generateQuickSort(right);

    let index = 0;
    while(lefts.length > index || rights.length > index) {
        const leftNode = lefts.length > index ? lefts[index] : lefts[lefts.length - 1];
        const rightNode = rights.length > index ? rights[index] : rights[rights.length - 1];

        duplicateArray = [...leftNode, pivot, ...rightNode];

        index++;
    }

    return [...duplicateArray];
}`;
            break;
        case "custom":
            algoCode = `function generateSort(unsortedArray) {
    let steps = []; // stores all the individual steps taken by the algorithm.
    steps.push([...unsortedArray]); // pushing the initial array for the first step.

    // run your sorting code and push the updated array to steps with every step taken

    return steps;
}`;

            algoCode = localStorage.getItem("custom-code") ?? algoCode;
            break;
        case "bubble-sort":
        default:
            explanation = [
                "Sorts the array using multiple passes. After the first pass, the maximum goes to end (its correct position). Same way, after second pass, the second largest goes to second last position and so on.",
                "In every pass, process only those that have already not moved to correct position. After k passes, the largest k must have been moved to the last k positions.",
                "In a pass, we consider remaining elements and compare all adjacent and swap if larger element is before a smaller element. If we keep doing this, we get the largest (among the remaining elements) at its correct position."
            ];

            exampleSteps = [
                [2, 3, 1],
                [2, 1, 3],
                [2, 1, 3],
                [1, 2, 3]
            ];

            algoCode = `function generateBubbleSort(unsortedArray) {
    let duplicateArray = [...unsortedArray];
    let sorted = false;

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
            }
        }
    }

    return [...duplicateArray];
}`;
            break;
    }

    return [explanation, exampleSteps, algoCode];
}

export {generateRandomArray, getAlgorithmExplanation}