
let textArea = document.querySelector("#message");
let remain = document.querySelector("#remaining");
let used = document.querySelector("#used");
let warning = document.querySelector("#warning");

textArea.addEventListener("input", function () {

    let count = textArea.value.length;


    if (count > 100) {
        textArea.value = textArea.value.slice(0, 100);
        count = 100;
    }


    let message = 100 - count;


    used.textContent = count;
    remain.textContent = message;


    if (message < 10) {
        remain.style.color = "red";
    } else {
        remain.style.color = "green";
    }


    if (message === 0) {
        warning.textContent = "Character limit reached!";
        warning.style.color = "red";
    } else {
        warning.textContent = "";
    }

});
