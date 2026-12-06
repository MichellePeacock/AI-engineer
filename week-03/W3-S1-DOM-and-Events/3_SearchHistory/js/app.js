const form = document.querySelector("#search-form");
const input = document.querySelector("#search-term");
const error = document.querySelector("#search-error");
const list = document.querySelector("#searches");

// The source of truth
const searches = [];

// TODO 1: render()
// Clear the list with list.replaceChildren(), then add one <li> per search using textContent.
// Give each li a data-index attribute so you know which search it is: li.dataset.index = i
function render() {
}

// TODO 2: handle the form's submit event
// - call event.preventDefault()
// - read and trim the input value
// - if it's empty, show a message in the error element and stop
// - otherwise clear the error, push the term into searches, clear the input, and render


// TODO 3: event delegation
// Add ONE click listener to the list. Find the clicked li with event.target.closest("li"),
// remove that search from the array with splice, then render.
