// COMMUNITY FORM
const communityForm = document.querySelector("#community-form");
const formMessage = document.querySelector("#form-message");

communityForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formMessage.textContent = "Welcome to the MOB! Your message has been received.";

    communityForm.reset();
});

