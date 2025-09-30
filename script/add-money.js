// console.log('sfjhgsziofakfhbjarew')




document.getElementById('add-Money').addEventListener('click',function(event){
    event.preventDefault();
    // console.log(event)
    console.log('hello');
    const amount  = document.getElementById('amount').value;

// console.log(amount);
  const convertedAmount = parseFloat(amount);
console.log( convertedAmount)

const pin = document.getElementById("pin").value;
    // console.log(pin);
     const convrtedPin = parseInt(pin);

console.log(convrtedPin);

const mainBalance = document.getElementById("main-valance").innerText;
const convertedMainBalance = parseFloat(mainBalance);
console.log(convertedMainBalance);


if(convrtedPin===1234){
console.log("okay add kara jabe")
const sum = convertedMainBalance + convertedAmount;
console.log(sum);
const mainBalance = document.getElementById("main-valance").innerText=sum;

}
else{
    alert("pin shtik na")
}





})



// console.log('sfjhgsziofakfhbjarew')




// document.getElementById('login-btn').addEventListener('click',function(event){
//     event.preventDefault();
//     // console.log(event)
//     console.log('hello')

//     const acountNumber = document.getElementById("Acount-number").value;
//     // console.log(acountNumber);

//     const pin = document.getElementById("pin").value;
//     console.log(acountNumber, pin);
//     const convrtedPin = parseInt(pin);



//     if(acountNumber.length === 11){
// console.log("yes")

// if(convrtedPin === 1234){
// console.log("okay tikh ache")

// window.location.href="./main.html"


// }
// else{
//    alert("pinn thik nai ")
// }


//     }
//     else{
//        alert("ned valid acount number")
//     }
// })