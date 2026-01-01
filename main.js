var input = prompt("Enter a character (number or string):");

var charCode = input.charCodeAt(0);



if (charCode >= 48 && charCode <= 57) {

    alert("The input is a number.");

} else if (charCode >= 65 && charCode <= 90) {

    alert("The input is an uppercase letter.");

} else if (charCode >= 97 && charCode <= 122) {

    alert("The input is a lowercase letter.");

} else {

    alert("The input is a special character or other symbol.");

}



var num1 = parseInt(prompt("Enter first integer:"));

var num2 = parseInt(prompt("Enter second integer:"));



if (num1 > num2) {

    console.log(num1 + " is larger.");

} else if (num2 > num1) {

    console.log(num2 + " is larger.");

} else {

    console.log("Both integers are equal.");

}



var number = parseFloat(prompt("Enter a number:"));



if (number > 0) {

    alert("The number is positive.");

} else if (number < 0) {

    alert("The number is negative.");

} else {

    alert("The number is zero.");

}



var char = prompt("Enter a single character:").toLowerCase();



if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {

    console.log(true);

} else {

    console.log(false);

}



var correctPassword = "mypassword111";

var userPassword = prompt("enter your password:");



if (!userPassword) {

    alert("Please enter your password");

} else if (userPassword === correctPassword) {

    alert("your password is correct");

} else {

    alert("your password is incorrect");

}



var greeting;

var hour = 13;



if (hour < 18) {

    greeting = "Good day";

} else {

    greeting = "Good evening";

}



var time = parseInt(prompt("Enter time in 24-hour format (e.g., 1900):"));



if (time >= 0 && time < 1200) {

    alert("Good morning!");

} else if (time >= 1200 && time < 1700) {

    alert("Good afternoon!");

} else if (time >= 1700 && time < 2100) {

    alert("Good evening!");

} else if (time >= 2100 && time <= 2359) {

    alert("Good night!");

}