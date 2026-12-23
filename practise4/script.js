
let key = document.querySelector("#key");
let code = document.querySelector("#code");
let modifier = document.querySelector("#modifier");
let eventType = document.querySelector("#eventType");

// Q1–Q6: Keyboard keydown event
document.addEventListener("keydown", function (event) {

    // Q6: Reset on Escape
    if (event.key === "Escape") {
        key.textContent = "Waiting...";
        code.textContent = "Waiting...";
        modifier.textContent = "Waiting...";
        eventType.textContent = "Waiting...";
        return;
    }

    // Q1: Detect pressed key
    key.textContent = event.key;

    // Q2: Display physical key code
    code.textContent = event.code;

    // Q3 & Q4: Detect single and multiple modifiers
    let modifiers = [];

    if (event.ctrlKey) {
        modifiers.push("Ctrl");
    }

    if (event.shiftKey) {
        modifiers.push("Shift");
    }

    if (event.altKey) {
        modifiers.push("Alt");
    }

    modifier.textContent = modifiers.length > 0
        ? modifiers.join(" + ")
        : "None";

    // Q5: Display event type
    eventType.textContent = "keydown";
});

// Q5: Detect key release
document.addEventListener("keyup", function (event) {
    eventType.textContent = "keyup";
});
