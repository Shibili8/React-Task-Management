# Role-Based Task Management Application (React)

A simple role-based task management system built using React where:

Admins can create, assign, and reassign tasks using drag-and-drop

Users can view only their assigned tasks and mark them as completed

All data is stored in browser localStorage (no backend)

## Features
### Admin

Login as Admin

Create new tasks

Assign tasks to users

Reassign tasks using drag-and-drop

View all tasks

### User

Login as User

View assigned tasks

Mark tasks as Completed

Task status persists after refresh

## Tech Stack

React (v18+)

React Hooks & Context API

react-dnd & react-dnd-html5-backend

UUID

Browser localStorage

## Project Setup
1️⃣ Clone or Download the Project

git clone <https://github.com/Shibili8/React-Task-Management.git>
cd react-task-management


OR unzip the project folder.

2️⃣ Install Dependencies
npm install

3️⃣ Start the Development Server
npm start


### The application will run at:

http://localhost:3000

### Default Login Credentials
#### Admin Login
Username: admin,
Password: admin123

#### User Login
Username: user1,
Password: user123

Username: user2,
Password: user123

## Data Persistence

Tasks and users are stored in browser localStorage

Data persists across page refresh

Clearing browser storage will reset the app

## Folder Structure


    src/
    ├── components/
       ├── AdminDashboard.js       
       ├── LoginForm.js
       ├── TaskForm.js
       ├── TaskList.js
       ├── UserDashboard.js
    ├── contexts/
       └── AuthContext.js

    ├── utils/
       └── storage.js
    ├── App.css
    ├── App.js
    ├── index.js
    

## Functional Flow

User logs in as Admin or User

Role-based dashboard is displayed

Admin creates & assigns tasks

Tasks can be reassigned using drag-and-drop

Users complete assigned tasks

All changes persist in localStorage


## Notes

No backend or API is used

Internet is required only for installing dependencies

Built for learning React state management, role-based UI, and drag-and-drop