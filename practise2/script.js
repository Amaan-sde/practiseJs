let btn = document.querySelector("#increment");
let btn2 = document.querySelector("#decrement")
let btn3 = document.querySelector("#reset")

let counter = document.querySelector("#count");
let count = 0;

btn.addEventListener("click", function () {
    count++;
    counter.textContent = count;
    if (count > 9) {
        count--;
    }
    if (count == 0) {
        counter.style.color = "black"
    }
    if (count > 0) {
        counter.style.color = "green"
    }


})

btn2.addEventListener("click", function () {
    count--;
    counter.textContent = count;
    if (count < -9) {
        count++;
    }
    if (count == 0) {
        counter.style.color = "black"
    }
    if (count < 0) {
        counter.style.color = "red"
    }


})

btn3.addEventListener("click", function () {
    count = 0;
    counter.textContent = count;
    counter.style.color = "black"
})


