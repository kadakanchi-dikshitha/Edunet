

// function add?(a,b){
//     let result=a+b;
//     console.log(result)
// }
// add(5,50);
// // fnname




// function kmToMiles(km) {
//     let miles = km * 0.621371;
//     return miles;
// }

// let result = kmToMiles(10);

// console.log(result);function celsiusToFahrenheit(celsius) {
//     return (celsius * 9 / 5) + 32;
// }

// console.log(celsiusToFahrenheit(25));


// function kgToPounds(kg) {
//     return kg * 2.20462;
// }

// console.log(kgToPounds(10));

// function simpleInterest(principal, rate, time) {
//     return (principal * rate * time) / 100;
// }

// console.log(simpleInterest(10000, 5, 2));``



// let a=10;
// let b=25;
// let c=55;
// let d=75;
// console.log(`i'm printing abc values a:${a} b:${b} c:${c}`)


// let mem1="Dikshitha";
// let mem2="viya";
// let mem3="diya";
// console.log(`i'm printing members values mem1:${mem1} mem2:${mem2} mem3:${mem3}`)



// let weight=50;
// if (weight<=18 ){
//     console.log("Underweight");
// }
// else if(weight<=24)
//     {
//     console.log("Healthy weight");
// }

// else if(weight<=29){
//     console.log("Healthy weight");
// }


// else if(weight<=45){
//     console.log(" Mostly Healthy weight");
// }

// else{
//     console.log("Obseity");
// }

// function hello(){



// document.getElementById("Greeting").innerText="Namaste";
// document.getElementById("Greeting").style.color="Purple";
// document.getElementById("Greeting").style.backgroundColor="pink";
// document.getElementById("Greeting").style.fontSize="30px";
// }


//     function convert() {
//     let km = document.getElementById("km").value;

//     let miles = km * 0.621371;

//     document.getElementById("result").innerHTML = miles.toFixed(2) + " miles";
//     document.getElementById("result").innerHTML =
//         miles + " miles = " + kilometers.toFixed(2) + " kilometers";
// }
  function mvalidate( ){
    let mobile=document.getElementById("mobile").value;
    console.log(mobile)
    if(mobile.length==10){
        alert("valid Number")

    }

    
    else{
        alert("Invalid Number")
    }
  }



  function Evalidate(){
let Email=document.getElementById("Email").value;
console.log(Email)
if(Email.includes("@")){
    alert("valid email")
}
else{
    alert("invalid email")
   }
}