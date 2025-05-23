const characters = "#";
const count = 10;
const rows = [];
const inverted = true;

function padRow(rowNum, rowCount) {
    return " ".repeat(rowCount - rowNum) + characters.repeat(2 * rowNum - 1) + " ".repeat(rowCount - rowNum);
}


for (let i = 1; i <= count; i++) {
    if (inverted) {
        rows.unshift(padRow(i, count));
    } else {
        rows.push(padRow(i, count));
    }
}

// while (rows.length < count) {
//     rows.push(padRow(rows.length + 1, count) + "\n");
// }

// for (let i = count; i > 0; i--) {
//     rows.push(padRow(i, count) + "\n");
// }

let result = ""

for (const row of rows) {
    result = result + row + "\n";
}

console.log(result);