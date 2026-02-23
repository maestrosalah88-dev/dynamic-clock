🕒 Dynamic Clock Application
📌 Project Overview

This project is a dynamic digital clock built using React and Vite. The application displays the current date and time in a readable format and updates automatically every second.

The main goal of this project was to practice:

Setting up a React project using Vite

Managing dependencies using npm

Creating reusable components using JSX

Using React Hooks (useState, useEffect)

Integrating an external npm package (date-fns)

Structuring a React application following best practices

🚀 Features

Displays the current date

Displays the current time

Automatically updates every second

Uses date-fns for clean and readable date formatting

Clean and colorful user interface

Component-based architecture

🛠️ Technologies Used

React – Frontend library

Vite – Fast development build tool

JavaScript (ES6)

date-fns – Date formatting library from npm

CSS – Styling

📦 Installation & Setup

To run this project locally:

1️⃣ Create the project using Vite
npm create vite@latest dynamic-clock


Choose:

Framework → React

Variant → JavaScript

2️⃣ Navigate into the project folder
cd dynamic-clock

3️⃣ Install dependencies
npm install

4️⃣ Install date-fns
npm install date-fns

5️⃣ Start the development server
npm run dev


Open the provided local URL in your browser (usually http://localhost:5173/).

📁 Project Structure
dynamic-clock/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── Clock.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js

🔹 App.jsx

Renders the main Clock component.

🔹 Clock.jsx

Contains the clock logic and UI.
Uses useState to store time and useEffect to update it every second.

🔹 main.jsx

Application entry point. Connects React to the DOM.

🔹 index.css

Handles styling and layout.

⚙️ How It Works

The Clock component initializes the current date using useState.

useEffect sets up a timer with setInterval that updates the state every second.

When the state updates, React automatically re-renders the component.

The date-fns package formats the date and time into a readable format.

Example output:

Monday, February 23rd 2026
04:25:12 PM

🎯 Learning Outcomes

By completing this project, I gained hands-on experience with:

React project setup using Vite

Working with React Hooks

Installing and using npm packages

Managing component structure

Creating dynamic UI updates

Understanding how React re-renders components

📌 Future Improvements

Add dark/light mode toggle

Add multiple time zones

Add animations

Improve responsive design

Deploy to GitHub Pages or Netlify

👨‍💻 Author

Developed as part of a React lab exercise focused on building dynamic web applications and understanding npm package management.