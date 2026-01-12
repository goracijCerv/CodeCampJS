let price = 1.87;
let cid = [
    ['PENNY', 1.01],
    ['NICKEL', 2.05],
    ['DIME', 3.1],
    ['QUARTER', 4.25],
    ['ONE', 90],
    ['FIVE', 55],
    ['TEN', 20],
    ['TWENTY', 60],
    ['ONE HUNDRED', 100]
];

const displayChangeDue = document.getElementById("change-due");
const cash = document.getElementById("cash");
const purchaseButton = document.getElementById("purchase-btn");
const cashDrawerDisplay = document.getElementById("cash-drawer-display");

const formatValues = (status, change) => {
    displayChangeDue.innerHTML = `<p>Status: ${status}</p>`;
    displayChangeDue.innerHTML += change.map(([n, amount]) => `<p>${n}: $${amount}</p>`).join('');
}

const checkCashRegister = () => {
    const cashInCents = Math.round(Number(cash.value) * 100);
    const priceInCents = Math.round(price * 100);

    if (cashInCents < priceInCents) {
        alert("Customer does not have enough money to purchase the item");
        cash.value = '';
        return;
    }

    if (cashInCents === priceInCents) {
        displayChangeDue.innerHTML = "<p>No change due - customer paid with exact cash</p>";
        cash.value = '';
        return;
    }

    let changeDue = cashInCents - priceInCents;

    const reverseCid = [...cid].reverse().map(([label, value]) => [label, Math.round(value * 100)])
    const valuesInCents = [10000, 2000, 1000, 500, 100, 25, 10, 5, 1];
    const result = { status: "OPEN", change: [] };
    const totalCid = reverseCid.reduce((prev, [_, val]) => prev + val, 0) //Contamos lo que se tiene en la caja registradora

    if (totalCid < changeDue) {
        displayChangeDue.innerHTML = 'Status: INSUFFICIENT_FUNDS';
        cash.value = '';
        return;
    }

    if (totalCid === changeDue) {
        result.status = 'CLOSED';
    }

    for (let i = 0; i < reverseCid.length; i++) {
        if (changeDue >= valuesInCents[i] && changeDue > 0) {
            const [name, amount] = reverseCid[i];
            const posibleChange = Math.min(amount, changeDue);
            const cantidad = Math.floor(posibleChange / valuesInCents[i]);
            const cantidadEnCambio = cantidad * valuesInCents[i];
            changeDue -= cantidadEnCambio;

            if (cantidad > 0) {
                result.change.push([name, cantidadEnCambio / 100]);
            }
        }
    }

    if (changeDue > 0) {
        displayChangeDue.innerHTML = "Status: INSUFFICIENT_FUNDS";
        cash.value = '';
        return;
    }

    formatValues(result.status, result.change);

}

const checkResults = () => {
    if (!cash.value) {
        alert("ingresa dinero");
        return;
    }
    checkCashRegister();
}

purchaseButton.addEventListener("click", checkResults)

cash.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        checkResults()
    }
});