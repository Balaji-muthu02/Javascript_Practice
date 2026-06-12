let num=15
for (i=1;i<=num;i++){
    if (i%5==0 && i%3==0){
        console.log("FizzBuzz")
    }
    else if(i%5==0){
        console.log("Fizz")
    }
    else if(i%3==0){
        console.log("Buzz")
    }
    else {
        console.log(i)
    }
}

marks=75

if (marks>=90 && marks<=100){
    console.log("A")

}
else if (marks>=80 && marks<90){
    console.log("B")
}
else if (marks>=70 && marks<80){
    console.log("C")
}
