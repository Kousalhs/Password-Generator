// Character pool
const characters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"

// DOM elements
const generateBtn = document.getElementById("generate-btn")
const passwordOne = document.getElementById("password-one")
const passwordTwo = document.getElementById("password-two")
const lengthInput = document.getElementById("length")
const copyNotification = document.getElementById("copy-notification")

// Generate button click
generateBtn.addEventListener("click", function () {

    let length = Number(lengthInput.value)

    if (length < 6) length = 6
    if (length > 32) length = 32

    lengthInput.value = length

    passwordOne.textContent = generatePassword(length)
    passwordTwo.textContent = generatePassword(length)

})

// Password generator function
function generatePassword(length) {

    let password = ""

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length)
        password += characters[randomIndex]
    }

    return password
}

// Copy to clipboard function
function copyPassword(text) {

    if (!text) return

    navigator.clipboard.writeText(text)

    showCopyNotification()

}   

// Copy when clicking password boxes
passwordOne.addEventListener("click", function () {
    copyPassword(passwordOne.textContent)
})

passwordTwo.addEventListener("click", function () {
    copyPassword(passwordTwo.textContent)
})

function showCopyNotification() {

    copyNotification.classList.add("show")

    setTimeout(function () {
        copyNotification.classList.remove("show")
    }, 1500)

}