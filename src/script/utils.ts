function isSorted(source: number[]) {
    for(let i = 0; i < source.length - 1; i++) {
        if(source[i] > source[i + 1]) return false;
    }

    return true;
}

function randomiseArray(source: number[]) {
    let randomArray: number[] = [...source];
    const length = randomArray.length;
    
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

export {isSorted, randomiseArray};