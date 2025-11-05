 Doctor Appointment Booking System — Starter (Simple Node.js + Express + MongoDB + Plain HTML)

Backend: Node.js + Express + Mongoose (MongoDB)
Frontend: simple `index.html` + fetch calls (no build tooling)
Features included: user registration, login (very simple, not production hardened), and appointment creation + list

 1) Create project folder + git (commands you can run)

Run these commands in Git Bash / terminal. Replace the GitHub URL placeholder with your repo URL when you create the repo on GitHub.

bash
 1. create project folder and enter it
mkdir "Doctor-Appointment-Booking-System"
cd "Doctor-Appointment-Booking-System"

2. init git
git init

3. create a basic .gitignore
cat > .gitignore <<'EOF'
node_modules
.env
EOF

4. create a README
cat > README.md <<'EOF'
Doctor Appointment Booking System

A simple web-based system that allows patients to book appointments with doctors. The system enables user registration, login, and appointment scheduling with doctor details. Built using **Node.js**, **Express**, **MongoDB**, and a basic HTML frontend. This project is part of the DIT 503 coursework, focusing on solving challenges in hospital appointment management.

Features
- Patient registration and login
- Book appointments based on doctor name and specialization
- View all booked appointments
- MongoDB database integration


Simple starter for DIT 503 project.
EOF

5. create initial commit
git add .
git commit -m "chore: init project"

6. create GitHub repo (option A: using gh CLI)
gh repo create "Doctor-Appointment-Booking-System" public -source=. --push

OR (option B): create repo on GitHub website, then add remote and push:
git remote add origin https://github.com/<your-username>/Doctor-Appointment-Booking-System.git
git branch -M main
git push -u origin main



 
