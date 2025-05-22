const characters = "#";
const count = 8;
const rows = [];

function padRow() {

}


for (let i = 0; i < count; i++) {
    rows.push(characters.repeat(i + 1) + "\n");
}