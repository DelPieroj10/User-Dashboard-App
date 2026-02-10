# User-Dashboard-App
React application that displays and manages a list of users, featuring debounced search and detailed user information displayed in a controlled modal.

### 🚀 Features
- Fetch users from an external API
- Search users by name (debounced)
- View user details in a controlled modal
- Smooth CSS animations
- Clean and scalable component architecture

### 🛠️ Tech Stack
- React
- Vite
- JavaScript (ES6+)
- CSS
- Bootstrap (UI)

### 📚 Concepts Applied
- Custom Hooks
- State lifting
- Derived state
- Conditional rendering
- Controlled components
- Separation of concerns

## 🧠 What I Learned
During this project, I reinforced and practiced several key React concepts:

- How to structure a React application by separating logic and UI concerns.
- Creating and using a custom Hook (`useUsers`) to encapsulate data fetching,
  filtering logic, and related state.
- Lifting state up to control shared behavior (selected user and modal visibility).
- Implementing controlled components for search input.
- Using derived state instead of duplicating data (`usersFiltered`).
- Handling conditional rendering for loading, error, empty states, and modals.
- Managing user interactions and events, including event propagation control.
- Improving user experience with debounced search and simple UI feedback.
- Understanding when to refactor components for better readability and scalability.

## 🏗 Architectural Decisions

Several architectural decisions were made to keep the project simple, maintainable, and easy to understand:

- **Custom Hook for data logic**  
  All data fetching, filtering, and search-related state lives inside `useUsers`.
  This keeps the main component clean and focused on rendering UI.

- **Single source of truth**  
  The full users list is stored once, and filtered users are derived from it.
  This avoids duplicated states and reduces potential bugs.

- **Controlled modal**  
  The modal does not manage its own open/close state.
  Instead, it is fully controlled by the parent component (`UserDashboardApp`), making the data flow predictable and easier to debug.

- **Presentational vs container components**  
  `UserCard` and `UserModal` are presentational components.
  They receive data and callbacks via props and do not own business logic.

- **Minimal complexity**  
  The project avoids unnecessary libraries or patterns.
  The goal was clarity and learning, not over-engineering.

- **Scalability in mind**  
  The current structure allows easy future improvements, such as:
  pagination, testing, TypeScript migration, or global state management.


👤 Author

Jean Piero Parra — React Developer (Trainee / Junior)
UX-oriented, clean architecture, and maintainable front-end solutions
