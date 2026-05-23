# InAmigos Foundation - NGO Website Prototype

A fully interactive, modern React-based NGO website prototype. This project features a stunning UI with glassmorphism, responsive design, and a simulated backend (using React Context and LocalStorage) to demonstrate core NGO functionalities.

## Features

### User Side
- **Interactive Donation System:** Preset & custom amount donations that instantly update the live dashboard.
- **Volunteer Registration:** Working form to join the cause.
- **Impact Dashboard:** Real-time animated counters and data visualization using Chart.js.
- **Campaign Management:** View active campaigns and track their funding progress.

### Admin Side (Accessible via "Admin Panel")
- **Live Analytics:** Track total donations, transactions, and registered volunteers.
- **Campaign Management:** Add new active campaigns seamlessly and see them appear on the user-side instantly.
- **Detailed Tracking:** Tabular views of all ongoing initiatives.

## How to Run This Project Locally

To run this project on your local machine, make sure you have [Node.js](https://nodejs.org/) installed, and follow these steps:

### 1. Clone the repository
If you haven't already, clone the project and navigate into the directory:
```bash
git clone https://github.com/Siddharthshetty02/Amingos_task_5.git
cd Amingos_task_5
```

### 2. Install Dependencies
Run the following command to install all the required npm packages (like React, Vite, React Router, and Chart.js):
```bash
npm install
```

### 3. Start the Development Server
Launch the local server to view the project in your browser:
```bash
npm run dev
```

### 4. View the App
Open your web browser and go to the link provided in the terminal, usually:
**http://localhost:5173/**

## Tech Stack
- **Frontend Framework:** React (Vite)
- **Routing:** React Router v6
- **Styling:** Vanilla CSS (CSS Variables, Flexbox/Grid, Glassmorphism)
- **Data Visualization:** Chart.js & react-chartjs-2
- **State Management:** React Context API + LocalStorage
