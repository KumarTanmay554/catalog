const fs = require('fs');

function dec(val, base) {
    let num = 0;
    for (let i = 0; i < val.length; i++) {
        let ch = val[i];
        let digit;
        if (/\d/.test(ch)) digit = ch.charCodeAt(0) - '0'.charCodeAt(0);
        else if (/[a-zA-Z]/.test(ch)) digit = ch.toUpperCase().charCodeAt(0) - 'A'.charCodeAt(0) + 10;
        else throw new Error("Invalid digit in value string");
        if (digit >= base) throw new Error("Digit not valid for base");
        num = num * base + digit;
    }
    return num;
}

function findC(points, k) {
    let c = 0;
    for (let i = 0; i < k; i++) {
        let term = points[i].y;
        for (let j = 0; j < k; j++) {
            if (i === j) continue;
            term *= (0 - points[j].x) / (points[i].x - points[j].x);
        }
        c += term;
    }
    return c;
}

function main() {
    const raw = fs.readFileSync('input.json');
    const allTests = JSON.parse(raw);

    allTests.forEach(tc => {
        const n = tc.keys.n;
        const k = tc.keys.k;

        let points = [];
        Object.entries(tc).forEach(([key, value]) => {
            if (key === 'keys') return;
            let x = parseInt(key, 10);
            let base = parseInt(value.base, 10);
            let val = value.value;
            let y = dec(val, base);
            points.push({ x, y });
        });

        points.sort((a, b) => a.x - b.x);

        console.log("Decoded points:");
        points.forEach(p => {
            console.log(`  (x=${p.x}, y=${p.y})`);
        });

        let used = points.slice(0, k);

        let c = findC(used, k);
        console.log(`Secret constant c: ${c}`);
    });
}

main();