const openSignup = document.getElementById("BeginSignup");
const closeSignup = document.getElementById("Close-signup");
const signupPopup = document.getElementById("Popup");

function togglePopup() {
    signupPopup.classList.toggle('active');
}

openSignup.onclick = togglePopup;
closeSignup.onclick = togglePopup;