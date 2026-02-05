# Task 7: Add JavaScript DOM Manipulation

## Project Description
In this task, I enhanced my multi-page website by adding interactive features using JavaScript. The goal was to demonstrate how the Document Object Model (DOM) can be used to dynamically change the content and styling of a webpage in response to user actions. 

## Key Features Implemented
* **Script Integration**: Created a `script.js` file and linked it correctly at the end of the HTML body to ensure the DOM is fully loaded before execution. 
* **Element Selection**: Used DOM methods like `getElementById` and `querySelector` to target specific HTML elements. 
* **Event Handling**: Implemented an event listener to handle button click events. 
* **Dynamic Content & Styling**: Developed logic to toggle a 'dark-mode' class, modify text content, and update CSS styles dynamically. 
* **Debugging**: Used `console.log` statements to track the execution flow and debug the code within the browser console. 

## Deliverables
* **Interactive Web Page**: A functional page where users can trigger changes in real-time.
* **Dynamic Manipulation**: Visible changes to the website's UI (theme and text) through JavaScript. 

## Interview Questions & Answers
* **What is DOM?**
    The Document Object Model (DOM) is a programming interface for web documents. It represents the page so that programs can change the document structure, style, and content dynamically. 
* **How do events work in JS?**
    Events are actions or occurrences that happen in the system you are programming, which the system tells you about so your code can respond to them (e.g., a user clicking a button). 
* **Difference between querySelector and getElementById?**
    `getElementById` is used to select a single element by its unique ID. `querySelector` is more flexible as it allows you to select elements using any CSS selector (ID, class, or tag). 
* **What is event bubbling?**
    Event bubbling is a type of event propagation where an event starts from the deepest target element and then bubbles up through its ancestors in the DOM tree. 
* **Why is JS loaded at the end?**
    Loading JavaScript at the end of the HTML document ensures that all HTML elements are rendered first. This prevents the script from trying to access elements that do not yet exist in the DOM. 
