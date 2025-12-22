const openSignup = document.getElementById("BeginSignup");
const closeSignup = document.getElementById("Close-signup");
const signupPopup = document.getElementById("Popup");

function togglePopup() {
    signupPopup.classList.toggle('active');
}

openSignup.onclick = togglePopup;
closeSignup.onclick = togglePopup;

const form = document.getElementById('form');
const username = document.getElementById('UsernameSP');
const email = document.getElementById('email');
const dob = document.getElementById('DOB');
const password = document.getElementById('PasswordSP');
const password2 = document.getElementById('RepeatPassword');

form.addEventListener('submit', e => {
	e.preventDefault();
	
	if (checkInputs()) {
        alert("¡Te has registrado con exito!");
        location.reload();
    }
});

function checkInputs() {
	const usernameValue = username.value.trim();
	const emailValue = email.value.trim();
    const dobValue = dob.value;
	const passwordValue = password.value.trim();
	const password2Value = password2.value.trim();

    let allValid = true;
	
	if(usernameValue === '') {
		setErrorFor(username, 'Debe ingresar un nombre de usuario');
        allValid = false;
	} else {
		setSuccessFor(username);
	}
	
	if(emailValue === '') {
		setErrorFor(email, 'Debe ingresar un email');
        allValid = false;
	} else if (!isEmail(emailValue)) {
		setErrorFor(email, 'Email no valido');
        allValid = false;
	} else {
		setSuccessFor(email);
	}

    if (dobValue === '') {
        setErrorFor(dob, 'Ingrese su fecha de nacimiento');
        allValid = false;
    } else {
        const selectedDate = new Date(dobValue);
        const hoy = new Date();

        const edadMinima = 18;
        const edad = hoy.getFullYear() - selectedDate.getFullYear();

        if (selectedDate > hoy) {
            setErrorFor(dob, 'No puede ingresar una fecha futura');
            allValid = false;

        } else if (edad < edadMinima) {
            setErrorFor(dob, 'Debes tener 18 años para crear una cuenta');
            allValid = false;

        } else {
            setSuccessFor(dob);
        } 
    }
	
	if(passwordValue === '') {
		setErrorFor(password, 'Debe ingresar una contraseña');
        allValid = false;
	} else {
		setSuccessFor(password);
	}
	
	if(password2Value === '') {
		setErrorFor(password2, 'Repita su contraseña');
        allValid = false;
	} else if(passwordValue !== password2Value) {
		setErrorFor(password2, 'Las contraseñas no coinciden');
        allValid = false;
	} else{
		setSuccessFor(password2);
	}

    return allValid;
}

function setErrorFor(input, message) {
	const formControl = input.parentElement;
	const small = formControl.querySelector('small');
	formControl.className = 'form-control error';
	small.innerText = message;
}

function setSuccessFor(input) {
	const formControl = input.parentElement;
	formControl.className = 'form-control success';
}
	
function isEmail(email) {
	return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);
}