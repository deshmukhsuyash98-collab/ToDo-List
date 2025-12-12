const inputEle = document.getElementById("input");
const addBtn = document.getElementById("addBtn");
const taskBox = document.querySelector(".taskContainer");

addBtn.addEventListener("click", function () {
  const task = inputEle.value;
  inputEle.value = "";

  const taskContainer = document.createElement("div");

  taskContainer.classList.add("task");

  taskContainer.innerHTML = ` <svg class="priority" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12.0006 18.26L4.94715 22.2082L6.52248 14.2799L0.587891 8.7918L8.61493 7.84006L12.0006 0.5L15.3862 7.84006L23.4132 8.7918L17.4787 14.2799L19.054 22.2082L12.0006 18.26ZM12.0006 15.968L16.2473 18.3451L15.2988 13.5717L18.8719 10.2674L14.039 9.69434L12.0006 5.27502L9.96214 9.69434L5.12921 10.2674L8.70231 13.5717L7.75383 18.3451L12.0006 15.968Z"></path></svg> <p id="taskarea">${task}</p> <svg class="dltBtn"  xmlns="https://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24"height="24"fill="currentColor"><path d="M17 6H22V8H20V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V8H2V6H7V3C7 2.44772 7.44772 2 8 2H16C16.5523 2 17 2.44772 17 3V6ZM18 8H6V20H18V8ZM9 11H11V17H9V11ZM13 11H15V17H13V11ZM9 4V6H15V4H9Z" ></path> </svg>`;
  const deletBtn = taskContainer.querySelector(".dltBtn");

  deletBtn.addEventListener("click", function () {
    taskBox.removeChild(taskContainer);
  });
  const priority=taskContainer.querySelector(".priority");
  priority.addEventListener("click",function(){
      priority.classList.toggle("red");
      if(priority.classList.contains("red")){
          taskBox.prepend(taskContainer);
      }
  })
  taskBox.appendChild(taskContainer);
});