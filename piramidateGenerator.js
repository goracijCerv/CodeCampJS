const characters = "#";
const count = 10;
const rows = [];

function padRow(rowNum, rowCount) {
    return " ".repeat(rowCount - rowNum) + characters.repeat(2 * rowNum - 1) + " ".repeat(rowCount - rowNum);
}


// for (let i = 1; i <= count; i++) {
//     rows.push(padRow(i) + "\n");
// }
let done = 0;
while (done != count) {
    done++;
    rows.push(padRow(done, count) + "\n");
}
let result = ""

for (const row of rows) {
    result = result + row + "\n";
}

console.log(result);