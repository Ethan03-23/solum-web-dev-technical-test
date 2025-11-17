# C. Frontend Login Page

## Overview

This folder contains a fully functional login page implemented using:

- HTML
- CSS
- JavaScript (frontend only)

No backend is used.

The page includes:

- Email & password inputs
- Form validation
- Error messages
- Simulated user accounts
- Successful login screen
- Logout functionality
- Responsive + modern UI

---

## How the Program Works

### 1. User enters email and password  
JavaScript performs validation:

#### Email:
- Not empty  
- Must exist in hardcoded list (e.g. `test@example.com`)  

#### Password:
- 8–16 characters  
- At least 1 uppercase  
- At least 1 lowercase  
- At least 1 number  
- At least 1 symbol  

If email exists but password is incorrect → show an error.

---

### 2. Successful Login  
- Login form hides  
- Welcome screen appears  
- Displays the user's email  
- “Logout” button resets everything

---

## How to Run

### Option 1 — Using Live Server (recommended)
1. Right-click `index.html`
2. Select **Open with Live Server**

### Option 2 — Basic browser open  
Double-click `index.html`.

---

## Files

- `index.html` — structure
- `styles.css` — styling
- `script.js` — logic
