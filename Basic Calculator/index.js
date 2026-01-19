let display = document.querySelector("#display")
let buttons = document.querySelector(".buttons")

const state = {
    current: "",
    previous: "",
    operator: null
}

// updating ui //
function updateDisplayValue(value){
 display.value = value
}


// performing operation //
function calculate(a,b,operator){
    const x = Number(a)
    const y = Number(b)

    switch (operator) {
        case "+": return x+y;
        case "-": return x-y ;
        case "*": return x*y;
        case "/": ; return y===0? "error": x/y
        default: return y 
    }
}

// displaying number //

function appendNumber(number){
if(number==="." && state.current.includes("."))return;

state.current += number

updateDisplayValue(state.current)

}

// choosing operator //

function chooseOperator(operator){
if (state.current==="") return;

if(state.previous !== ""){
    compute()
}
state.operator = operator;
state.previous = state.current
state.current=""
}

// calculating or getting output // 

function compute(){
    if(!state.previous || !state.current || !state.operator)return;

    const result = calculate(
        state.previous,
        state.current,
        state.operator
    )

    state.current = String(result)
    state.previous = ""
    state.operator = null

    updateDisplayValue (state.current)
}

// clearing display/input //

function clearAll(){
    state.current = ""
    state.previous = ""
    state.operator = null
    updateDisplayValue("")
}

// adding key event //

document.addEventListener("keydown", (e)=>{
    if(!isNaN(e.key) || e.key === "."){
        appendNumber(e.key)
    }

    if(["+", "-", "*", "/"].includes(e.key)){
        chooseOperator(e.key)
    }

    //"Enter" --> equals to // 
    if(e.key=== "Enter"){
        compute()
    }

    // "Delete" --> clear //
    if(e.key==="Delete"){
        clearAll()
    }

    if(e.key===isNaN){
        alert("Please enter valid number")
    }

})

// adding click event //

buttons.addEventListener("click", (e)=>{
    const button = e.target

    if(button.dataset.number){
        appendNumber(button.dataset.number)
    }

    if(button.dataset.operator){
        chooseOperator(button.dataset.operator)
    }

    if(button.dataset.action === "equals"){
        compute(button.dataset.action)
    }

    if(button.dataset.action==="clear"){
        clearAll(button.dataset.action)
    }
})