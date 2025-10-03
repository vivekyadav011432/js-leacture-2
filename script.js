let a= 6; 
let b = 5;
let c = "6";
let con1 = a===c;
let con2 = a>b;
console.log(con1&&con2);


console.log("!(a>b) = ", !(a>b));

let age = 13;

if (age >= 18 ){
    console.log("you were eligible");

}
else {
    console.log("you were not eligible");

}

let mode = "dark";
let color;

if (mode === "dark"){
    color = "black";
}
if (mode === "light"){
    color = "white";
}

console.log(color);

let mode1 = "light";
let color1;

if (mode1 === "dark"){
    color1 = "black";
}
else{
    color1 = "white";
}

console.log(color1);
let x = 5;
if (x%2==0){
    console.log("even");

}else{
    console.log("odd");

}

let a1 = 18

if (a1 < 18) {
    console.log("minnor");

} else if (a1 >= 18 & a1 <= 40) {
    console.log("javan");

} else if (a1 >= 40 & a1 <= 60) {
    console.log("javan ladka");

} else if (a1 >= 60 & a1 <= 80) {
    console.log("buddhau");

} else {
    console.log("buddhau ultra");

}

let result = a >= 18 ? "adult" : "not adult";
console.log(result);

alert("bhag mc");
let name1 = prompt("emter the name");
if (name1 % 5 === 0) {
    console.log("yes it is multiple of 5");
} else {
    console.log(name1, "it is not multiple of 5");
}


let name = 89.9;
if (name <=100 & name>=90) {
    console.log("A");
}else if(name <90 & name>=80){
    console.log("B");
}else if(name <80 & name>=70){
    console.log("C");
}else if(name <70 & name>=60){
    console.log("D");
} else {
    console.log("F");
}


