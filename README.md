# Solum Practical Questions – Complete Technical Test Solution

This repository contains fully completed and well-documented solutions for the **Solum Web Developer Technical Test**.  

The test consists of three independent tasks:
- **Task A — Mystic Waves** (Python)
- **Task B — CargoCraft Fleet** (Python)
- **Task C — Frontend Login Page** (HTML, CSS, JavaScript)



# 1. Environment Setup

## Install Visual Studio Code  
https://code.visualstudio.com/

## Install Python 3  
https://www.python.org/downloads/

During installation, make sure you tick:
Add Python to PATH




#  2. Required VS Code Extensions

### For Python (Tasks A & B)
- Python (Microsoft)
- Pylance
- Python Debugger

### For Frontend (Task C)
- HTML CSS 
- JavaScript 
- Prettier (optional)




# 3. Project Structure
Solum-Practical-Questions/
│
├── README.md
│
├── A/ <-- Task A (Python)
│   ├── main.py <-- Fully commented Python solution
│   └── input.txt <-- Example test input
│
├── B/ <-- Task B (Python)
│   ├── main.py <-- Fully commented Python solution
│   └── input.txt <-- Example test input
│
└── C/ <-- Task C (Frontend)
    ├── index.html <-- Login page UI
    ├── styles.css <-- UI styling
    └── script.js <-- Validation + logic





#  4. How to Run Each Task

# Task A — Mystic Waves (Python)
This task computes the total energy of an alternating sequence:
x, -x, x, -x, x, ...

Rules:
- If `n` is **even** → total = 0  
- If `n` is **odd** → total = x  



## Step 1 — Edit/Create `input.txt` inside folder A
Copy example inputs into input.txt file:

Example:
Input:
4
1 4
2 5
3 6
4 7

## Step 2: Run the program
Open a terminal in the root folder in VS Code: (Command prompt not powershell)

Run the following: (if python doesn't work, you may have to use python3)

cd A
python main.py < input.txt

Expected Example output:
0
2
0
4


# Task B — CargoCraft Fleet (Python)

Solve: 4a + 6b = n


Find:
- Minimum number of crafts (`a + b`)
- Maximum number of crafts  
Or output **-1** if it's not possible.



## Step 1 — Edit/Create `input.txt` inside folder B

Example:
4
4
7
24
998244353998244352

## Step 2: Run the program
Open a terminal in the root folder in VS Code: (Command prompt not powershell)

cd B
python main.py < input.txt

Expected Example Output:
1 1
-1
4 6
166374058999707392 249561088499561088




# Task C — Frontend Login Page (HTML, CSS, JavaScript)
This task implements a responsive login interface with:
- Email + password input
- Full password validation
- Error handling
- Hardcoded valid credentials
- A welcome screen after successful login
- Logout button


## How to Run (NO Live Server Required)

1. Go to folder `C/`
2. Double-click: index.html

This will open the login page in your default web browser.

### Valid test credentials:
Email: test@example.com
Password: Test@1234!



