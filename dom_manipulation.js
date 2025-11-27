let list = document.querySelector("#item-list");
let btn = document.querySelector("#add-btn");
btn.addEventListener("click", function () {
    let newItem = document.createElement("li");
    newItem.innerText = "New Item";
    list.appendChild(newItem);
    let count = list.children.length;
    if (count % 2 === 1) {
        newItem.style.fontWeight = "bold";
        newItem.style.color = "blue";
    } else {
        newItem.style.fontStyle = "italic";
        newItem.style.color = "red";
    }
});