const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

const ask = (query) => new Promise((resolve) => readline.question(query, resolve));

(async () => {
    let count = parseInt(await ask(''));
    let sum = 0;

    for (let i = 0; i < count; i++) {
        sum += parseFloat(await ask(''));
    }

    console.log(sum);
    readline.close();
})();
