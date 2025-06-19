const buttonCheck = document.getElementById("check-btn");
const inputText = document.getElementById("text-input");
const resultText = document.getElementById("result");


const checkPalindrome = input => {
    if (input === '') {
        alert("Please input a value");
        return;
    }
    resultText.replaceChildren();

    const cleanInput = input.replace(/\[^A-Za-z0-9]/gi, "").toLowerCase();
    const resultMsg = `${input} ${[...cleanInput].reverse().join("") === cleanInput ? "is a palindrome." : "is not a palindrome."} `
    const p = document.createElement("p");
    p.innerText = resultMsg;
    p.classList.add("palindrome-result"); // Add this line
    resultText.appendChild(p);

}

buttonCheck.addEventListener("click", () => {
    checkPalindrome(inputText.value);
    inputText.value = "";
})

buttonCheck.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        checkPalindrome(inputText.value);
        inputText.value = "";
    }
})