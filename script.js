let mas = JSON.parse(localStorage.getItem("mas")) || [];
function save() {
  localStorage.setItem("mas", JSON.stringify(mas));
}
let filter = "all";

const filterAll = document.getElementById("filterAll");
const filterCompleted = document.getElementById("filterCompleted");
const filterUncompleted = document.getElementById("filterUncompleted");
const container = document.querySelector(".container");
const input = document.getElementById("taskInput");
const addButton = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
filterAll.addEventListener("click", (e) => {
  filter = "all";
  render();
  console.log(filter);
});
filterCompleted.addEventListener("click", (e) => {
  filter = "completed";
  render();
  console.log(filter);
});
filterUncompleted.addEventListener("click", (e) => {
  filter = "uncompleted";
  render();
  console.log(filter);
});
addButton.addEventListener("click", (e) => {
  const text = input.value;
  if (!text) return;
  const task = [text, false];
  mas.push(task);
  save();
  render();
  console.log(mas);
});
function render() {
  taskList.innerHTML = "";
  mas.forEach((task, index) => {
    if ((filter === "completed") & (task[1] === false)) {
      return;
    }
    if ((filter === "uncompleted") & (task[1] === true)) {
      return;
    }
    taskList.insertAdjacentHTML(
      "beforeend",
      `
        <div id= '${index}' class= 'element'>
            <p class = 'title'>${task[0]}</p>
           <input type="checkbox" class = 'check' ${task[1] ? "checked" : ""}>
            <button class = 'delete'>Удалить</button>
        </div>       
        `,
    );

    const block = taskList.lastElementChild;
    const check = block.querySelector(".check");
    const deletebtn = block.querySelector(".delete");
    deletebtn.addEventListener("click", (e) => {
      mas.splice(index, 1);
      block.remove();
      save();
      render();
    });

    check.addEventListener("change", (e) => {
      task[1] = e.target.checked;
      save();
      render();
      console.log(mas);
    });
  });
}
render();
