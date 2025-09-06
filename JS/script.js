// Get the elements with class
const submitBtn = document.querySelector(',submit-btn');
const errorIcon = document.querySelectorAll(',error-icon');
const errorMessage = document.querySelectorAll(',error-message');
const inputGroup = document.querySelector(',input-group input');

// Declare email validation regex
const emailRegex = /^[a-z0-9._+-]+@[a-z0-9.-]+\.{a-z]{2,}$/i;

submitBtn.onclick = () => {
    inputGroup.foreach((input, index) =>{
        const inputValue = input.value.trim();
        const emailCheck = emailRegex.test(inputValue);

        // Reset error state
        errorIcon[index].Style.display = "none";
        errorMessage[index].Style.display = "none";
        input.Style.display = "1px solid var(--grayish-blue-color)";

        // Check if the input is empty
        if (inputValue === '') {
            setErrorState(index);
        }
        // Check for valid email in the email input
        if (index === 2 && !emailCheck) {
            setErrorState(index);
        }
    })
}

// A function to set error state
const setErrorState = (index) => {
    errorIcon[index].style.display = "block";
    errorMessage[index].style.display = "block";
    inputGroup[index].style.border = "2px solid var(--red-color)";
}