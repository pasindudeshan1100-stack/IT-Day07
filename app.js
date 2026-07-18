function showAlert() {
    Swal.fire({
  title: "Custom width, padding, color, background.",
  width: 600,
  padding: "3em",
  color: "#716add",
  background: "#fff url(/images/trees.png)",
  backdrop: `
    rgba(0,0,123,0.4)
    url("/images/nyan-cat.gif")
    left top
    no-repeat
  `
});
}

const customerList=[];
customerList.push(1);
customerList.push(2);
customerList.push(3);

let revAr= customerList.reverse();

console.log(revAr);

const productList=[
    {name:"laptop", price: 1000, inStock:true},
    {name:"phone", price: 500, inStock:false},
    {name:"tablet", price: 300, inStock:true},
    {name:"monitor", price: 200, inStock:false}
];

// let inStockitems=products.filter(
//     function(product) {
//         return productFilter(product)
//     }   
// )

// function productFilter(product) {
//     return product.inStock == true;
// }

// console.log(inStockitems);

// function getSum(num1, num2) {
//     return num1 + num2;
// }
// getSum(5, 10);

// let getSum=function(num1, num2) {
//     return num1 + num2;
// }
// console.log(getSum(5, 10));

// let getSum=(num1, num2) => {
//     return num1 + num2;
// }
// console.log(getSum(5, 10));

// let sample= txtValue =>{
//     return txtValue;
// }
// console.log(sample("Hello World!"));

let getSum=(num1, num2) => num1 + num2;
console.log(getSum(5, 10));

let sample= txtValue => txtValue;
console.log(sample("Hello World!"));

for (product of productList) {
    console.log(product);
}
productList.forEach(product => {
    console.log(product);
});