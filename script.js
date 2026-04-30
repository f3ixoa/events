//2
let buttonClick = document.getElementById("jsButton")
buttonClick.addEventListener('click',() => {
    console.log("Событие обработано через JS")
})

//3
let divClick = document.getElementById("myDiv")
divClick.addEventListener('click',() => {
    divClick.style.backgroundColor = "blue"
})
divClick.addEventListener('mouseover', () => {
    console.log("Элемент нажат")
})

//4
let inputShow = document.getElementById("textInput")
inputShow.addEventListener('keydown', (event) =>{
    console.log("Нажата:", event.key)
})

//5
let linkCancel = document.getElementById("myLink")
linkCancel.addEventListener('click',(event) =>{
    event.preventDefault
    console.log("Переход по ссылке отменен")
})

//6
let listShow = document.getElementById("list")
listShow.addEventListener('click', (event)=>{
    console.log(event.target.textContent)
})

//7
let inputShow2 = document.getElementById("keyboardInput")
inputShow2.addEventListener('keydown',(event)=>{
    console.log(event.code)
})