function runTasks(){

// 1 greetUser
function greetUser(name){
console.log(`Welcome to Stackly, ${name}`);
}
greetUser("John");

// 2 calculateSalary
function calculateSalary(basic,bonus){
return basic + bonus;
}
console.log("Salary:",calculateSalary(20000,5000));

// 3 checkEvenOdd
function checkEvenOdd(num){
return num%2===0?"Even":"Odd";
}
console.log(checkEvenOdd(7));

// 4 findMax
function findMax(a,b,c){
return Math.max(a,b,c);
}
console.log(findMax(10,20,15));

// 5 calculateGST
function calculateGST(price){
return price + price*0.18;
}
console.log(calculateGST(100));

// 6 login
function login(username,password){
if(username==="admin" && password==="1234"){
console.log("Login Successful");
}else{
console.log("Invalid Login");
}
}
login("admin","1234");


// Default Parameters

function createEmployee(name,role='Trainee'){
console.log(name,role);
}
createEmployee("Alex");

function calculateDiscount(price,discount=10){
return price - price*(discount/100);
}
console.log(calculateDiscount(1000));

function orderFood(item,quantity=1){
console.log(item,quantity);
}
orderFood("Pizza");


// Scope

var company="Stackly";

function showCompany(){
console.log(company);
}
showCompany();

if(true){
var a=10;
let b=20;
const c=30;
console.log(a,b,c);
}

function privateVar(){
let secret="hidden";
console.log(secret);
}
privateVar();


// Hoisting

console.log(testVar);
var testVar="Hoisting example";

try{
console.log(testLet);
}catch(e){
console.log("Error:",e.message);
}
let testLet=5;

sayHello();
function sayHello(){
console.log("Hello before declaration");
}


// Function Types

function namedFunction(){
console.log("Named Function Example");
}
namedFunction();

let multiply=function(a,b){
return a*b;
}
console.log(multiply(5,6));

let square=n=>n*n;
console.log(square(4));


// Callbacks

function processData(callback){
callback();
}
processData(()=>console.log("Callback executed"));

function calculate(a,b,operation){
return operation(a,b);
}
console.log(calculate(5,3,(a,b)=>a+b));

function task(callback){
console.log("Calculation Done");
callback();
}
task(()=>console.log("Task Completed"));

function userData(callback){
let user={name:"John"};
callback(user);
}
userData(user=>console.log(user));


// Currying

function add(a){
return function(b){
return function(c){
return a+b+c;
}
}
}
console.log(add(1)(2)(3));

const multiplyCurried=a=>b=>c=>a*b*c;
console.log(multiplyCurried(2)(3)(4));


// IIFE

(function(){
console.log("Website Loaded");
})();

(function(price){
let discount=price*0.1;
console.log(price-discount);
})(500);


// Generators

function* couponGen(){
for(let i=0;i<3;i++){
yield Math.random().toString(36).substring(2,8);
}
}
let coupons=couponGen();
console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);

function* motivation(){
yield "Keep coding";
yield "Debug like a pro";
yield "Never stop learning";
}
let msg=motivation();
console.log(msg.next().value);
console.log(msg.next().value);
console.log(msg.next().value);


// Spread Operator

let arr1=[1,2,3];
let arr2=[4,5,6];
let merged=[...arr1,...arr2];
console.log(merged);

let clone=[... [10,20,30]];
console.log(clone);

let obj1={name:"John"};
let obj2={role:"Developer"};
let mergedObj={...obj1,...obj2};
console.log(mergedObj);


// Rest Operator

function sumAll(...numbers){
return numbers.reduce((a,b)=>a+b,0);
}
console.log(sumAll(1,2,3,4));

function showArgs(first,...rest){
console.log("First:",first);
console.log("Rest:",rest);
}
showArgs(1,2,3,4);

function totalBill(...prices){
return prices.reduce((a,b)=>a+b,0);
}
console.log(totalBill(100,200,300));


// Destructuring

let [x,y,z,w]=[10,20,30,40];
console.log(x,y,z,w);

let {name,role,salary}={name:'Naveen',role:'Developer',salary:40000};
console.log(name,role,salary);

let arr=[5,6,7,8];
let [first,,,last]=arr;
console.log(first,last);

let [a1,a2,[a3,a4]]=[1,2,[3,4]];
console.log(a3,a4);


// Array Manipulation

let nums=[1,2,3,4,5];
nums.push(6);
nums.pop();
nums.shift();
nums.unshift(0);
console.log(nums);

let replace=[1,2,3,40,50,6];
replace.splice(3,2,4,5);
console.log(replace);

}