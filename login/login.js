
// Get form elements
 const form = document.getElementById('registrationForm');
 const fullName = document.getElementById('fullname');
 const emailId = document.getElementById('emailid');
 const phone = document.getElementById('phone');
 const password = document.getElementById('password');
 const confirmPassword = document.getElementById('confirmpassword');
 const nameError = document.getElementById('nameError');
 const emailError = document.getElementById('emailError');
 const phoneError = document.getElementById('phoneError');
 const passwordError = document.getElementById('passwordError');
 const confirmPasswordError = document.getElementById('confirmPasswordError');
 function validateName() {
 if (fullName.value.trim().length < 5) {
 nameError.textContent = "Name must be at least 5 characters";
 return false;
 }
 nameError.textContent = "";
 return true;
 }
 function validateEmail() {
 if (!emailId.value.includes("@")) {
 emailError.textContent = "Enter a valid email address";
 return false;
 }
 emailError.textContent = "";
 return true;
 }
 function validatePhone() {
 if (phone.value === "123456789" || phone.value.length !== 10 || isNaN(phone.value)) {
 phoneError.textContent = "Phone must be a 10-digit number and not 123456789";
 return false;
 }
 phoneError.textContent = "";
 return true;
 }
