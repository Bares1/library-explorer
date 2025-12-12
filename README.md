## Library Explorer

A React + Typescript application for browsing, filtering, and managing a collection of books.

## How to Run

This project was bootstrapped with Create React App.

1. Install Dependencies - open your terminal in the project directory and run:

   ```bash
   npm install

   ```

2. Start the Application - Run the following line to run the app in development mode:

   ```bash
   npm start

   ```

   and then open http://localhost:3000 to view it in your browser.

## Desicions & Tradeoffs

-All applcation states (such as books, search, filters and favourites) are inside App.tsx. Child components like `ToolBar` and `BookCard` are "dumb" components (presentational only).
This enables to avoid synchronization issues between components, but on the other hand will require to pass the data 1 or 2 levels down.

-Used CSS Modules for components-specific styling and standard CSS for the main layout.
This prevented possible className conflicts (for example `.container` in ToolBar won't break the layout), but it led to a bit more file overhead since it required creating seperate files for different components, rather than using inline styles.

-Organized source code into feature-based sub-folders which will make reusing UI elements easier (components) and will allow to prevent circular dependency issues (types).
This made the initial setup a bit longer than a flat structure, but significally improved the navigation and maintainabillity (even for a tiny library).

-Added a "No Results" that distinguished between a failed search term and strict filtering.
This will add guidance to the user to fix the specific issue, rather than blindly resetting everything.
