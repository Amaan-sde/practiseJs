let inp = document.querySelector('#taskInput');
let btn = document.querySelector('#addBtn');
let ul = document.querySelector('#taskList');

btn.addEventListener('click', function () {
    let li = document.createElement("li");
    li.textContent = inp.value;

    ul.appendChild(li);
    inp.value = " "
});

