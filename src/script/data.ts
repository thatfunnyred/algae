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

    switch(algorithm) {
        case "bubble-sort":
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
            break;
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
            break;
        default:
            break;
    }

    return [explanation, exampleSteps];
}

export {generateRandomArray, getAlgorithmExplanation}