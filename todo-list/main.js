// <!-- <li>
//   <input type="checkbox" />
//   <span>2</span>
//   <button>x</button>
// </li> -->

const createinputElem = document.querySelector("#todo-form input")
const createBtnElem = document.querySelector("#todo-form button")
const todoListElem = document.querySelector("#todo-list")


const createTask = (e) => {
    e.preventDefault();

    const task = document.createElement("li");
    todoListElem.append(task);

    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    task.append(checkbox);

    const name =document.createElement("span")
    name.innerText = createinputElem.value;
    task.append(name)


    const deleteBtn = document.createElement("button")
    deleteBtn.innerText = "x"
    task.append(deleteBtn)

    task.addEventListener("change", () => {
        task.classList.toggle("completed")

    })

    task.addEventListener("change", (event) => {
        if (event.target.type === 'checkbox') {
        const taskText = event.target.nextElementSibling.innerText.trim();
        if (event.target.checked) {
            alert(`Задача "${taskText}" успешно выполнена`);
        }
    }
    })

    deleteBtn.addEventListener("click", () => {
        task.remove()
    })



}

createBtnElem.addEventListener("click", createTask);


// change