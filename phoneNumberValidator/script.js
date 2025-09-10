const inputValue = document.getElementById("user-input");
const clearButton = document.getElementById("clear-btn");
const checkButton = document.getElementById("check-btn");
const resultDisplay = document.getElementById("results-div");

const clearResults = () => {
    inputValue.value = '';
    resultDisplay.textContent = '';
}

const validatePhoneNumber = (phoneNumber) => {
    const phoneRegex = /^(?:1\s?)?(\(\d{3}\)|\d{3})[-.\s]?\d{3}[-.\s]?\d{4}$/gi;
    return phoneRegex.test(phoneNumber);
}

const checkNumber = () => {
    const phoneNumber = inputValue.value;
    if (phoneNumber.trim() === '') {
        window.alert("Please provide a phone number");
        return;
    }
    if (validatePhoneNumber(phoneNumber)) {
        resultDisplay.textContent = `Valid US number: ${phoneNumber}`
    }
    if (!validatePhoneNumber(phoneNumber)) {
        resultDisplay.textContent = `Invalid US number: ${phoneNumber}`
    }
}

clearButton.addEventListener("click", clearResults);
checkButton.addEventListener("click", checkNumber);
checkButton.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        checkNumber();
    }
})