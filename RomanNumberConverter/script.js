const numberInput = document.getElementById('number');
const button = document.getElementById('convert-btn');
const response = document.getElementById('output');
//Constantes de valores
const arrayDeValores = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
const valorString = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I']

const checkInput = () => {
    const input = parseInt(numberInput.value);

    //si el valor es nullo
    if (!numberInput.value || isNaN(input)) {
        response.textContent = 'Please enter a valid number'
        return;
    }

    if (input < 1) {
        response.textContent = "Please enter a number greater than or equal to 1"
        return;
    }

    if (input >= 4000) {
        response.textContent = "Please enter a number less than or equal to 3999";
        return
    }

    response.textContent = numberToRoman(input);
    numberInput.value = "";
}

const numberToRoman = (num) => {
    let responseRoman = '';
    let numm2 = num;
    for (let i = 0; i < arrayDeValores.length; i++) {
        while (numm2 >= arrayDeValores[i]) {
            numm2 = numm2 - arrayDeValores[i];
            responseRoman += valorString[i];
        }
    }
    return responseRoman;
}

button.addEventListener('click', checkInput);

numberInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        checkInput();
    }
})