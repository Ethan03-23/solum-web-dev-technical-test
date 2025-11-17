// HARD-CODED VALID USERS
const VALID_USERS = [
  {
    email: "test@example.com",
    password: "Test@1234!" // meets all password rules
  },
  {
    email: "user@example.com",
    password: "User@2024!"
  }
];

// DOM ELEMENTS 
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

  return ""; // No problems
}

// FORM SUBMISSION HANDLER
loginForm.addEventListener("submit", function (event) {
  event.preventDefault(); // prevent actual submit to server
  clearErrors();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  let hasError = false;

  // EMAIL VALIDATION
  if (email === "") {
    emailError.textContent = "Email must not be empty.";
    hasError = true;
  }

  // Find matching user if exists
  const user = VALID_USERS.find((u) => u.email === email);

  // Non-existent email
  if (!hasError && !user) {
    emailError.textContent = "This email does not exist.";
    hasError = true;
  }

  // PASSWORD VALIDATION
  const passwordErrorMsg = validatePasswordRules(password);
  if (passwordErrorMsg !== "") {
    passwordError.textContent = passwordErrorMsg;
    hasError = true;
  }

  // Check incorrect password
  if (!hasError && user && user.password !== password) {
    credentialsError.textContent =
      "Email exists, but the password is incorrect.";
    hasError = true;
  }

  // If any error, stop login
  if (hasError) {
    return;
  }

  // SUCCESSFUL LOGIN
  loginContainer.classList.add("hidden");
  welcomeContainer.classList.remove("hidden");
  welcomeMessage.textContent = `Welcome, ${email}!`;
});

// LOGOUT 
logoutButton.addEventListener("click", function () {
  loginForm.reset();
  clearErrors();

  welcomeContainer.classList.add("hidden");
  loginContainer.classList.remove("hidden");
});

// FORGOT PASSWORD
forgotPasswordLink.addEventListener("click", function (event) {
  event.preventDefault();
  alert(
    "Password reset is not implemented in this demo.\n\n" +
      "Try logging in using:\n" +
      "Email: test@example.com\nPassword: Test@1234!"
  );
});
