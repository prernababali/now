# To-Do Application with User Authentication

This project implements a complete mobile To-Do application featuring secure user authentication, task management, and a clean, modern interface. The app supports creating, updating, sorting, and managing tasks while communicating with a backend API for persistent storage.

---

## Features Implemented

### 🔐 Authentication
- User registration with **name, email, and password**
- User login with credential validation
- Protected routes — tasks are accessible only after authentication
- Logout functionality that clears user session
- Global auth state handled cleanly through context

### 📝 Task Management
- Add tasks with:
  - Title  
  - Description  
  - Deadline  
  - Priority (Low / Medium / High)
- Edit existing tasks
- Delete tasks
- Mark tasks as completed / incomplete with confirmation dialog
- All task operations synced with backend API

### 📅 Bonus Features Completed
- **Deadline support** with date picker
- **Priority-based UI styling**
- **Automatic task sorting**
  - Higher priority first  
  - Earlier deadlines first  
- **Modern UI styling**
- Validation + error messages for all forms
- Clean navigation flow between screens
- Global Axios token management

---

## Technical Approach

### 🧩 State Management
Auth state and task state are managed through **React Context**, ensuring:
- Clean separation of concerns  
- Centralized logic for fetching, updating, and sorting tasks  
- Global availability of authentication status

### 🌐 Backend Integration
All API calls (login, register, CRUD for tasks) are handled using Axios in a dedicated `/services` layer:
- `authService.ts` manages authentication requests  
- `taskService.ts` handles all task operations  

Authentication tokens are automatically attached to every outgoing request.

### 🗂 Folder Structure (Clean & Organized)

src/
├── context/ # Auth & Task providers (global state)
├── navigation/ # App and Auth stacks + root navigator
├── screens/ # Login, Register, Task List, Add/Edit Task
├── services/ # Axios API service modules
├── utils/ # (Reserved for future helper functions)
└── constants/ # (Reserved for shared constants)

yaml
Copy code

Unused folders like `components`, `types`, or `store` were removed to keep the project cleaner.

---

## Key Highlights
- Clear separation between **UI**, **state**, and **network layers**
- Meaningful comments across major files explaining important logic
- User-friendly interface with intuitive layout
- Consistent styling across the app
- Fully responsive and stable task workflow
- Error handling for login, registration, and backend failures

---

## Conclusion
The application fulfills all primary requirements:
✔ Registration & Login  
✔ Adding, updating, deleting tasks  
✔ Viewing tasks with status  
✔ Backend API integration  
✔ Clean and maintainable codebase  
✔ Bonus functionalities implemented  




The project demonstrates ability in building an end-to-end mobile application with authentication, state management, backend communication, and a polished UI.