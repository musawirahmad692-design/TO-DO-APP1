let heading = document.createElement("h1")
heading.textContent = "ToDo List"
document.body.appendChild(heading)

let input = document.createElement("Input")
input.type = "Test"
document.body.append(input)

let btn = document.createElement("button")
btn.textContent = "abc ➕"
document.body.append(btn)

let list = document.createElement("ol")
document.body.append(list)

btn.addEventListener("click",()=>{
    let li = document.createElement("li")
    li.textContent = input.value
    list.appendChild(li)
    input.value = " "
})

