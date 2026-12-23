let inp = document.querySelector('#taskInput');
let btn = document.querySelector('#addBtn');
let ul = document.querySelector('#taskList');
let err = document.querySelector('#error')

btn.addEventListener('click', function () {
    if (inp.value === " ") {
        err.textContent = "Please enter a task!"
        return;
    }
    else {
        let btn1 = document.createElement("button")
        let li = document.createElement("li");
        li.textContent = inp.value;
        btn1.textContent = "delete this"

        ul.appendChild(li);
        ul.appendChild(btn1)
        inp.value = " "
        err.textContent = ' '
        btn1.addEventListener('click', function () {
            ul.removeChild(li)
            ul.removeChild(btn1)
        })
    }
});



