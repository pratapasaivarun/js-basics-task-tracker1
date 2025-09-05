// Difficulty: very easy

// ✅ 1. Change placeholder text dynamically
document.getElementById("taskInput").placeholder = "✏️ Type your task here...";

function showTask() {
 const input = document.getElementById("taskInput");
 const output = document.getElementById("output");

 // ── TEACHING-BUG #2 (logic) ──
 if (input.value.trim() === "") {
   output.innerText = "Please enter a task!";
 } else {
   output.innerText = input.value; // ✅ using innerText (safe for HTML input)
 }

 // ── TEACHING-BUG #5 (style) ──
 output.style.fontSize = "24px";
}

function makeBold() {
 const output = document.getElementById("output");
 output.style.fontWeight = "bold";
 output.style.color = "red";
}

// ✅ 4. New italic function
function makeItalic() {
 const output = document.getElementById("output");
 output.style.fontStyle = "italic";
}

// ✅ 3. Try innerHTML (renders HTML tags typed in input)
function tryInnerHTML() {
 const input = document.getElementById("taskInput");
 const output = document.getElementById("output");
 output.innerHTML = input.value;
}

// ✅ 5. Try textContent (displays raw text including tags)
function tryTextContent() {
 const input = document.getElementById("taskInput");
 const output = document.getElementById("output");
 output.textContent = input.value;
}

// ✅ 2. Fix: correct function name for Clear button
function clearTask() {
 const output = document.getElementById("output");
 output.textContent = "";
}


