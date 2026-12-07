const form = document.querySelector("#quiz-form");
const resultBox = document.querySelector("#quiz-result");
const resultLevel = document.querySelector("#result-level");
const resultMessage = document.querySelector("#result-message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const answers = document.querySelectorAll("#quiz-form input[type='radio']:checked");
    let score = 0;

    for (let i = 0; i < answers.length; i++) {
        score = score + Number(answers[i].value);
    }

    if (score <= 3) {
        resultLevel.textContent = "Your risk level: Low";
        resultMessage.textContent = "Most basic protections are in place. Keep up your good habits and review them regularly.";
    } else if (score <= 7) {
        resultLevel.textContent = "Your risk level: Medium";
        resultMessage.textContent = "Some protections are missing. Address the areas listed on the security tips page.";
    } else {
        resultLevel.textContent = "Your risk level: High";
        resultMessage.textContent = "Several important protections are missing. Start with the security tips immediately.";
    }

    resultBox.classList.remove("hidden");
    console.log("Answers counted:", answers.length, "Score:", score);
});