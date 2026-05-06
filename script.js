function showProfile() {
    const profileResult = document.querySelector("#profileResult");
    const heroSection = document.querySelector(".hero");

    profileResult.textContent = "I am a Junior NYU student studying Economics and Mathematics. My background includes academic research, project experience, leadership in student organizations, and community service.";

    profileResult.classList.toggle("selected-result");
    heroSection.classList.toggle("hero-selected");
}

const profileButton = document.querySelector("#profileButton");

if (profileButton) {
    profileButton.addEventListener("click", showProfile);
}