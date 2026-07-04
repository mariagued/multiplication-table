function countGreaterThen(value, values) {
    let count = 0;
    for (let i = 0; i < values.length; i++) {
        if (values[i] > value) {
            count++;
        }
    }

    return count;
}

export {countGreaterThen};