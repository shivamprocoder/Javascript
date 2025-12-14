var a = prompt("Enter 1st number:");
var b = prompt("Enter 2nd number:");
document.write("<h3>Mathematical Operations</h3>"+"<br>");
var sum = Number(a) + Number(b);
document.write(`Sum of ${a} and ${b} is: ${sum}`+ "<br>");
var sub = Number(a) - Number(b);
document.write(`Subtraction of ${a} and ${b} is: ${sub}`+ "<br>");
var mul = Number(a) * Number(b);
document.write(`Multiplication of ${a} and ${b} is: ${mul}`+ "<br>");
var div = Number(a) / Number(b);
document.write(`Divison of ${a} and ${b} is: ${div}`+ "<br>");
document.write("<br>");

document.write("<h3>JS Mathematic Expressions</h3>"+"<br>");
var num;
document.write("Value after variable declaration is: " + num + "<br>");
num = 5;
document.write("Intial Value is: " + num + "<br>");
num++;
document.write("Value after increment is: " + num + "<br>");
num+=7;
document.write("Value after addition is: " + num + "<br>");
num--;
document.write("Value after decrement is: " + num + "<br>");
num%=3;
document.write("Remainder after dividing by 3 is: " + num + "<br>");
document.write("<br>");

document.write("<h3>Calculating the Cost of ticket...</h3>"+"<br>");
var cost;
cost = 5 * 600;
document.write("Total Cost of Buying 5 Tickets to a movie is: " + cost + "PKR"+ "<br>");
document.write("<br>");

document.write("<h3>Multiplication Table of 4...</h3>"+"<br>");
for(var i=1;i<=10;i++){
document.write("4 * "+i+" = "+(4*i)+"<br>");
}document.write("<br>");

document.write("<h3>Converison Temperature...</h3>"+"<br>");
var C = 25;
var F = (C * 9/5) + 32;
document.write("25 °C is " + F + "°F" + "<br>");

F = 70;
C = (F - 32) * 5/9;
document.write("70 °F is " + C + "°C" +"<br>");