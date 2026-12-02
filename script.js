// ============================================================
//  DOM LAB – To-Do List
//  Edit ONLY this file. index.html and style.css are provided.
//  Do the steps in order and test in the browser after each one.
//  Keep the console (F12) open!
// ============================================================

const STORAGE_KEY = "todos";

// ---------- Step 1: Select the elements ----------
// Use document.getElementById to get each element.
// Tip: console.log them to check none of them is null.
const form = null;           // TODO: id "todo-form"
const input = null;          // TODO: id "todo-input"
const errorMessage = null;   // TODO: id "error-message"
const list = null;           // TODO: id "todo-list"
const counter = null;        // TODO: id "counter"
const clearBtn = null;       // TODO: id "clear-completed"


// ---------- Step 2: Build a task ----------
// Write createTodoItem(text, completed = false) that RETURNS an <li>:
//
//   <li class="completed">            <- class only if `completed` is true
//     <input type="checkbox" />       <- checked if `completed` is true
//     <span class="todo-text">text</span>
//     <button class="delete-btn" type="button">✕</button>
//   </li>
//
// Use document.createElement, textContent, classList, append.
// Do NOT use innerHTML with user text (see bonus question 1 in SUJET.md).
function createTodoItem(text, completed = false) {
  // TODO
}


// ---------- Step 3: Validation ----------
// showError(message): set errorMessage.textContent, show it
//   (errorMessage.hidden = false) and add the CSS class "invalid"
//   to the input with classList.
// hideError(): does the opposite.
function showError(message) {
  // TODO
}

function hideError() {
  // TODO
}


// ---------- Step 4: Handle the form submission ----------
// Listen to the form's "submit" event:
//  - Call event.preventDefault() so the page does not reload.
//  - Read input.value and clean it with trim().
//  - If it is empty: showError("Veuillez saisir une tâche.") and stop.
//  - Otherwise: hideError(), create the task, append it to the list,
//    clear the input and give it the focus back (input.focus()).
//  - Finish with updateCounter() and saveTodos().


// ---------- Step 5: Complete / delete a task ----------
// Instead of one listener per <li>, add ONE listener on the list
// (event delegation) for "click" and "change":
//
//  - If event.target is a ".delete-btn" -> remove its parent <li>
//    (element.remove()). Tip: event.target.closest("li")
//  - If event.target is a checkbox      -> toggle the "completed" class
//    on its <li>: classList.toggle("completed", checkbox.checked)
//
// After every change: updateCounter() and saveTodos().


// ---------- Step 6: The counter ----------
// updateCounter() counts the <li> WITHOUT the "completed" class and writes
// e.g. "3 tâches restantes" in the counter element.
// Handle the singular: "0 tâche restante", "1 tâche restante".
// Tip: list.querySelectorAll("li:not(.completed)").length
function updateCounter() {
  // TODO
}


// ---------- Step 7: Clear completed tasks ----------
// On clearBtn click, remove every <li class="completed">.
// Tip: list.querySelectorAll("li.completed").forEach(li => li.remove())
// Then updateCounter() and saveTodos().


// ---------- Step 8: localStorage (required) ----------
// Tasks must survive a page reload.
//
// saveTodos(): loop over the <li> of the list, build an array of
//   { text, completed } objects and store it:
//   localStorage.setItem(STORAGE_KEY, JSON.stringify(array))
//
// loadTodos(): read localStorage.getItem(STORAGE_KEY). If a value exists,
//   JSON.parse it and, for each object, append
//   createTodoItem(text, completed) to the list.
//   Wrap JSON.parse in a try/catch: corrupted data must not crash the app.
//
// Check it in DevTools > Application > Local Storage.
function saveTodos() {
  // TODO
}

function loadTodos() {
  // TODO
}


// ---------- Step 9 (Bonus) ----------
// a) Double-click a task text to edit it.
// b) "All / Active / Completed" filter buttons.
// c) A button to check / uncheck every task.

// ---------- Startup ----------
loadTodos();
updateCounter();
