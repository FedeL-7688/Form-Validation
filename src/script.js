import './style.css'

const userEmail = document.getElementById('email');
const userPostal = document.getElementById('Postal');
const userPassword = document.getElementById('Password');
const userPassword2 = document.getElementById('Password2');
const submitBtn = document.querySelector('button');
const form = document.querySelector('#formBody');


function visualValidation(el){
    if (el.validity.valid) {
        el.classList.remove('invalid');
        el.classList.add('valid');
    }else {
        el.classList.remove('valid');
        el.classList.add('invalid');
    }
}

function testEmail(){
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (userEmail.value === "") {
        userEmail.setCustomValidity("Please enter your email address.");
        userEmail.reportValidity();
    } else if (!emailRegex.test(userEmail.value)) {
        userEmail.setCustomValidity("Please enter a valid email address. e.g: example@example.com");
        userEmail.reportValidity();
    
    } else {
        userEmail.setCustomValidity("");
        userEmail.reportValidity();
    }
    
}



function testPostal(){
    const postalRegex = /^\d{5}(-\d{4})?$/;
   
    if (userPostal.value === "") {
        userPostal.setCustomValidity("Please enter your postal code.");
        userPostal.reportValidity();
    } else if (!postalRegex.test(userPostal.value)) {
        userPostal.setCustomValidity("Please enter a valid postal code.");
        userPostal.reportValidity();
    } else {
        userPostal.setCustomValidity("");
        userPostal.reportValidity();
    }
}

function testPassword(){
    const passPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (userPassword.value === "") {
        userPassword.setCustomValidity("Please enter your password.");
        userPassword.reportValidity();
    } else if (!passPattern.test(userPassword.value)) {
        userPassword.setCustomValidity("Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.");
        userPassword.reportValidity();
    } else {
        userPassword.setCustomValidity("");
    }
}

function testPassword2(){
    if (userPassword2.value === "") {
        userPassword2.setCustomValidity("Please confirm your password.");
        userPassword2.reportValidity();
    } else if (userPassword2.value !== userPassword.value) {
        userPassword2.setCustomValidity("Passwords do not match.");
        userPassword2.reportValidity();
    } else {
        userPassword2.setCustomValidity("");
    }
}

function submitForm(){
    if (form.checkValidity()){
        alert("Form submitted successfully!");
    } else{
        alert("Please fill out the form correctly before submitting.");
    }
}

submitBtn.addEventListener('click', submitForm);
userEmail.addEventListener('input', testEmail);
userEmail.addEventListener('input', visualValidation(userEmail));
userPostal.addEventListener('input', testPostal);   
userPostal.addEventListener('input', visualValidation(userPostal));
userPassword.addEventListener('input', testPassword);
userPassword.addEventListener('input', visualValidation(userPassword));
userPassword2.addEventListener('input', testPassword2);
userPassword2.addEventListener('input', visualValidation(userPassword2));