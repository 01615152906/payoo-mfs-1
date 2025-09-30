


// document.getElementById('cash-Out-btn').addEventListener('click',function(event){
//     event.preventDefault();
//     console.log(event)
//     // console.log('hello');
// //     const pin  = document.getElementById('pin').value;
// // const convertedPin = parseFloat(pin);
// // console.log(typeof convertedPin)
// })




// console.log('sfjhgsziofakfhbjarew')

document.getElementById('cash-Out-btn').addEventListener('click',function(event){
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
const sum = convertedMainBalance - convertedAmount;
console.log(sum);
const mainBalance = document.getElementById("main-valance").innerText=sum;

}
else{
    alert("pin shtik na")
}





})