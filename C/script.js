/*************************************************
 * Task C – Login Page (Frontend Only)
 * ---------------------------------------------
 * This file contains all logic for:
 * - Email validation
 * - Password validation
 * - Showing error messages
 * - Successful login screen
 * - Logout functionality
 **************************************************/

// HARDCODED VALID USERS (FAKE DATABASE)
const VALID_USERS = [
  {
    email: "test@example.com",
    password: "Test@1234!"
  },
  {
    email: "user@example.com",
    password: "User@2024!"
  }
];

// GET DOM ELEMENTS
const loginContainer = document.getElementById("login-container");
const welcomeContainer = document.getElementById("welcome-container");

const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const credentialsError = document.getElementById("credentials-error");

const welcomeMessage = document.getElementById("welcome-message");
const logoutButton = document.getElementById("logout-button");
const forgotPasswordLink = document.getElementById("forgot-password");


// CLEAR ALL ERROR MESSAGES
function clearErrors() {
  emailError.textContent = "";
  passwordError.textContent = "";
  credentialsError.textContent = "";
}

// PASSWORD VALIDATION RULES
function validatePasswordRules(password) {
  if (password.length < 8 || password.length > 16) {
    return "Password must be between 8 and 16 characters.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter.";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number.";
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return "Password must contain at least one symbol.";
  }
  return "";
}


// FORM SUBMISSION HANDLER
loginForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop actual form submission

  clearErrors(); // Reset previous errors

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  let hasError = false;

  // EMAIL VALIDATION
  if (email === "") {
    emailError.textContent = "Email must not be empty.";
    hasError = true;
  }

  // Find the user in our fake database
  const user = VALID_USERS.find((u) => u.email === email);

  if (!hasError && !user) {
    emailError.textContent = "This email does not exist.";
    hasError = true;
  }

  // PASSWORD VALIDATION 
  const passwordProblem = validatePasswordRules(password);
  if (passwordProblem !== "") {
    passwordError.textContent = passwordProblem;
    hasError = true;
  }

  // Wrong password
  if (!hasError && user && user.password !== password) {
    credentialsError.textContent =
      "Email exists, but the password is incorrect.";
    hasError = true;
  }

  // If errors exist → stop here
  if (hasError) {
    return;
  }


  // SUCCESSFUL LOGIN
  loginContainer.classList.add("hidden");
  welcomeContainer.classList.remove("hidden");

  welcomeMessage.textContent = `Welcome, ${email}!`;
});


// LOGOUT HANDLER
logoutButton.addEventListener("click", function () {
  loginForm.reset();
  clearErrors();

  welcomeContainer.classList.add("hidden");
  loginContainer.classList.remove("hidden");
});


// 7. FORGOT PASSWORD POPUP
forgotPasswordLink.addEventListener("click", function (event) {
  event.preventDefault();
  alert(
    "Password recovery is disabled for this demo.\n\n" +
      "Use the valid test credentials:\n" +
      "Email: test@example.com\n" +
      "Password: Test@1234!"
  );
});
