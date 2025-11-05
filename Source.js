var items = ["ajith", "helllo", "namess"];
const buttons_CONTAINR = document.getElementById("button");
var target = null;

function renderItems() {
  buttons_CONTAINR.innerHTML = ""; 

  items.forEach((item, index) => {
   
    const row = document.createElement("div");
    row.style.display = "flex";
    row.style.alignItems = "center";
    row.style.gap = "10px";
    row.style.marginBottom = "8px";

    const text = document.createElement("span");
    text.textContent = item;
    text.style.minWidth = "100px"; 

    
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.classList.add("edit");


    editButton.addEventListener("click", () => {
      document.getElementById("myId").value = item;
      target = index;
    });

    row.appendChild(text);
    row.appendChild(editButton);

 
    buttons_CONTAINR.appendChild(row);
  });
}


renderItems();


function change() {
  if (target !== null) {
    items[target] = document.getElementById("myId").value;
    renderItems();
    document.getElementById("myId").value = "";
    target = null;
  }
}
