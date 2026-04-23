# Student Details
Name: Rashmita Saini
UID: 24BCC70013
Course: B.E. CSE (Cloud Computing)
Subject: Full Stack Development
University: Chandigarh University

## Experiment 7.1: Redux Store Setup with Toolkit
# Aim
To configure a centralized state management system using Redux Toolkit in a React application.

# Objectives
Configure Redux store using Redux Toolkit
Understand global state management
Integrate Redux with React using Provider
Organize project structure for scalability
Enable Redux DevTools for debugging

# Technologies Used
React.js (Hooks)
Redux Toolkit
React Redux
JavaScript (ES6)

# Description
This experiment demonstrates how to set up Redux Toolkit in a React application to manage global state efficiently. The Redux store acts as a centralized data source, allowing different components to access and update shared state.
The Provider component from React Redux wraps the application and makes the store accessible to all components. Redux DevTools helps in debugging and tracking state changes in real time.
# Features
Centralized state management
Redux store configuration
Integration with React app
DevTools support for debugging
Clean project structure

# Learning Outcomes
After completing this experiment, I learned:
How Redux Toolkit simplifies state management
How to configure a Redux store
How to connect React with Redux
How to manage global state efficiently
How to debug state using DevTools


## Experiment 7.2: Cart Slice and State Management
# Aim
To implement cart functionality using Redux Toolkit slices and reducers.

# Objectives
Create a cart slice using createSlice
Define reducers for cart operations
Manage cart items dynamically
Implement add, remove, and update features
Maintain clean and modular state logic

# Technologies Used
React.js
Redux Toolkit
JavaScript (ES6)

# Description
This experiment focuses on creating a cart slice using Redux Toolkit. The slice contains state and reducer functions that handle operations like adding items, removing items, and updating quantities.
Redux Toolkit simplifies reducer logic by allowing direct state mutation using Immer internally. This makes the code cleaner and easier to maintain.

# Features
Add items to cart
Remove items from cart
Update item quantity
Automatic state updates
Simplified reducer logic

# Learning Outcomes
After completing this experiment, I learned:
How to create slices using Redux Toolkit
How reducers manage state updates
How to implement cart operations
How to structure Redux logic
How Redux improves scalability


## Experiment 7.3: Cart UI Integration & Persistence
# Aim
To integrate Redux cart state with UI and persist data using localStorage.

# Objectives
Connect React components with Redux store
Display cart items dynamically
Implement real-time UI updates
Persist cart data using localStorage
Calculate total price dynamically

# Technologies Used
React.js
Redux Toolkit
React Redux
Material UI / Bootstrap
JavaScript (ES6)

# Description
This experiment demonstrates how to connect Redux state with the user interface. The cart component fetches data from the Redux store using selectors and updates state using dispatch actions.
Cart data is persisted using localStorage, ensuring that items remain even after refreshing the page. The UI dynamically updates whenever the state changes, providing a smooth user experience.

# Features
Dynamic cart UI
Real-time updates using Redux
Persistent cart data (localStorage)
Total price calculation
Responsive design

# Learning Outcomes
After completing this experiment, I learned:
How to connect Redux with UI components
How to use useSelector and useDispatch
How to persist data in localStorage
How to handle real-time UI updates
How to build scalable frontend architecture