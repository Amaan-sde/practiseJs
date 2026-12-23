let btn = document.querySelector('#changeText');
let h1 = document.querySelector('#heading')
let para = document.querySelector('#description')
btn.addEventListener("click", function () {
    h1.textContent = "JavaScript DOM Manipulation"
    para.textContent = "I have successfully changed the DOM!"
})


let btn2 = document.querySelector('#changeStyle');
btn2.addEventListener("click", function () {
    h1.style.color = "blue"
    h1.style.padding = "20px"
    h1.style.border = "2px solid black"
    h1.style.backgroundColor = "#90EEBF"
})
console.dir(btn2);

let resetBtn = document.getElementById('reset');

resetBtn.addEventListener('click', () => {


    heading.textContent = "Welcome to My Website";
    description.textContent = "This is the original paragraph.";

    heading.style.color = "";
    h1.style.backgroundColor = "";
    h1.style.border = "";
    h1.style.padding = "";

});