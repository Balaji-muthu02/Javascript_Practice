function delivery(callback) {
  console.log("Food is ready ");
  callback("Pizza");
}

function eat(food) {
  console.log("Eating", food);
}

delivery(eat);

function mainFunction(callback) {
  console.log("Step 1: Main work done");
  callback(); 
}

function secondaryFunction() {
  console.log("Step 2: Callback work done");
}

mainFunction(secondaryFunction);


function delivery(callback) {
  console.log("Food prepared ");  
  callback();                    
}

function eat() {
  console.log("Eating food");
}

delivery(eat);


function add(a,b,c){
    return a(b,c)
}
function sub(a,b){
    return a+b
}
console.log(add(sub,3,5))


function word(a,b,c){
    
}


function add(a,b,c){
    return a(b,c)
}
function sub(a,b){
    return a-b
}
console.log(add(sub,3,1))

function all(add,sub){
    let num1=add(2,3)
    let num2=sub(7,3)
    console.log(num1)
    console.log(num2)
}
function plus(a,b){
    return a+b
}
function minus(a,b){
    return a-b
}
console.log(all(plus,minus))







