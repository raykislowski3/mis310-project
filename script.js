const button = document.querySelector("#more-button");
const extraAdvice = document.querySelector("#extra-advice");

button.addEventListener("click", function () {
    extraAdvice.classList.toggle("hidden");

    if (extraAdvice.classList.contains("hidden")) {
        button.textContent = "Show Extra advice";
    } else {
        button.textContent = "Hide Extra advice";
    }

    console.log("Extra advice is hidden:", extraAdvice.classList.contains("hidden"));
});
