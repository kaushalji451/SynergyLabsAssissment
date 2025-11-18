### User Management CRUD Application (React + JSONPlaceholder API)

A fully functional CRUD User Management application built with React, React Router, and JSONPlaceholder API.
This project demonstrates fetching users, creating users, editing users, deleting users, routing, responsive UI, and smooth interactions using React Hooks.

### Features
 ### Core Features

Fetch Users from JSONPlaceholder API and display them in a clean table/list.

Create User using a form and simulate user creation via POST request.

Update User with a pre-filled edit form using PUT request.

Delete User using simulated DELETE request.

React Router for:

Home Page (/)

User Details Page (/users/:id)

Add New User Page (/add)

Edit User Page (/edit?id=)

React Hooks such as useState, useEffect, useParams, useNavigate.

Responsive design for mobile and desktop.

Error handling with user-friendly messages.

Smooth and intuitive interactions.

 Bonus Features

Skeleton/Loading Spinner while fetching API data.

TypeScript support.

 Technologies Used

React.js

React Router DOM

React Hook Form

JSONPlaceholder REST API

Axios 

Tailwind

TypeScript
```
 Project Structure
src/
│── components/
│   ├── UserList.jsx / .tsx
│   ├── UserForm.jsx / .tsx
│   ├── Loader.jsx
│── pages/
│   ├── Home.jsx
│   ├── UserDetailedPage.jsx
│   ├── AddUser.jsx
│   ├── EditUser.jsx
│── App.js
│── index.js
```

 Installation & Setup
 Clone this repository
git clone https://github.com/kaushalji451/SynergyLabsAssissment.git
cd SynergyLabsAssissment

###  Install dependencies
pnpm install

### Run the development server
pnpm run dev


### App will run on:
 http://localhost:5173

###  API Used

JSONPlaceholder Users API
Base URL: https://jsonplaceholder.typicode.com/users

### Action	Method	Endpoint
Fetch all users	GET	/users
Fetch single user	GET	/users/:id
Create new user	POST	/users
Update user	PUT	/users/:id
Delete user	DELETE	/users/:id

###  Error Handling

API errors are caught and displayed using error state.

User-friendly alerts or UI messages.
 Responsive UI

Fully mobile-friendly.

Scales well on tablets and desktops.

Smooth animations and interactions.

###  Code Comments

The project includes comments explaining:

Component roles

API functions

Hooks usage

Routing logic

UI flow

###  Author

Abhishek kumar kaushal
GitHub: https://github.com/kaushalji451