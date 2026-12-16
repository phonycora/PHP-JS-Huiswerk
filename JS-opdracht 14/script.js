var openModalButton = document.getElementById("open-modal");
var closeModalButton = document.getElementById("close-modal");
var ageModal = document.getElementById("age-modal");
var ageForm = document.getElementById("age-form");
var ageInput = document.getElementById("age");

openModalButton.addEventListener("click", function () {
    ageModal.hidden = false;
    ageInput.focus();
});

closeModalButton.addEventListener("click", function () {
    ageModal.hidden = true;
});

ageForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (ageInput.value === "") {
        ageInput.reportValidity();
        return;
    }

    if (ageInput.valueAsNumber > 18) {
        window.location.href = "https://www.wikipedia.org/";
        return;
    }

    ageModal.hidden = true;
    document.getElementById("main-content").hidden = true;
    document.getElementById("underage-message").hidden = false;
    document.body.classList.add("underage");
});