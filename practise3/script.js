let textArea = document.querySelector("#message")
let remain = document.querySelector("#remaining")
let used = document.querySelector('#used');


textArea.addEventListener("input", function () {
    let count = textArea.value.length;
    used.textContent = count
    let message = 100 - count;
    remain.textContent = message;
    if (message < 10) {
        remain.style.color = "red";
    }
    if (message >= 10) {
        remain.style.color = "green";
    }


})