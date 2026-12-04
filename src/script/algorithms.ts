function generateBubbleSort(unsortedArray: number[]) {
    let duplicateArray: number[] = [...unsortedArray];
    let steps: number[][] = [];
    let pointerSteps: number[] = [];
    let texts: string[] = [];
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
            }

            steps.push([...duplicateArray]);
            pointerSteps.push(i + 1);

            texts.push(`${num1} > ${num2}, don't swap!`);
        }
    }

    return [steps, pointerSteps, texts];
}

export { generateBubbleSort }