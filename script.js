
// // ## Console & Basics

// // 1. Print `"Hello JavaScript"` in the console.
// let a="Hello JavaScript";
// console.log(a);
// // or
// console.log("Hello JavaScript");
// // 2. Print your name, age, and city using one `console.log()`.    
// let Myname="Mehrouf";
// let age=24;
// let city="Thriprayar";
// console.log(Myname, age, city);
// // 3. Print a warning message using `console.warn()`.
// console.warn("This is a warning message!");
// // 4. Print an error message using `console.error()`.
// console.error("This is an error message!");
// // 5. Use `console.table()` to display an array of 5 numbers.
// let numbers=[1,2,3,4,5];
// console.table(numbers);
// // ---


// ## Variables

// 1. Create a variable called `studentName` and store your name in it.

// 2. Create a variable `age` and print it.
// 3. Create two variables and swap their values.
// 4. Create a constant variable for `PI` and print it.
// 5. Declare a variable without assigning a value and print it.
// 6. Create a variable `score` and increase it by 10.
// 7. Create three variables for first name, last name, and full name.

// ---
// // ## Variables

// // 1. Create a variable called `studentName` and store your name in it.
// let StudentName = "Mehrouf";
// console.log(StudentName);
// // 2. Create a variable `age` and print it.
// let age = 24;
// console.log(age);
// // 3. Create two variables and swap their values.
// var X =5;
// var Y =10;
// var X =10;
// var Y =5;
// console.log(X,Y);
// // 4. Create a constant variable for `PI` and print it.
// const PI ="3.14";
// console.log(PI);
// // 5. Declare a variable without assigning a value and print it.
// let a;
// console.log(a);
// // 6. Create a variable `score` and increase it by 10.
// let score =50;
// console.log(score+10);
// // 7. Create three variables for first name, last name, and full name.
// let FirstName = "Mehrouf";
// let LastName = "KA";
// let FullName = "Mehrouf KA";
// console.log(FirstName, LastName, FullName);
// // ---

// ✅ SAME IDEA, different names
// let cup1 = "tea";
// let cup2 = "coffee";

// let empty = cup1;   // park tea in a third cup
// cup1 = cup2;        // coffee goes into cup1
// cup2 = empty;       // tea goes into cup2

// console.log(cup1, cup2);   // coffee tea

// let drink1="juice"
// let drink2="water"
// let empty=drink1;
// drink1=drink2;
// drink2=empty;
// console.log(drink1,drink2);

// let mi="milk";
// let lk="soda";
// let blah="drink2";
// blah=drink2
// drink1=ik;
// console.log(mi,ik);

// const price = "49";
// const item = "headphones";
// console.log(typeof`the ${item} costs $${price}`);


// const fruit = "mango";
// const qty = "3";

// var b =console.log(`I bought ${qty} ${fruit}s`);   // line 1: just print the sentence
// console.log(typeof b);                    // line 2: separate line for the type




// ## Data Types

// // 1. Create variables of type string, number, boolean, null, and undefined. 
// let a="String";
// let b=10; 
// let c=true;
// let d=null;
// let e;
// console.log(typeof a, typeof b, typeof c, typeof d, typeof e);
// // 2. Check the type of different variables using `typeof`.
// let f="String";
// let g=10; 
// let h=true;
// let i=null;
// let j;
// console.log(typeof f, typeof g, typeof h, typeof i, typeof j);
// // 3. Store your mobile number in a variable and check its type.
// let MobileNumber=8859432931;
// console.log(typeof MobileNumber);
// // 4. Create a variable with value `null` and check its type.
// let jja=null;
// console.log(typeof jja);
// // 5. Create a bigint number and print it.
// let big=2345678987654567876567898767890987654567876545678765n;
// console.log(big);

// // ---



// // ## Type Conversion & Coercion

// // 1. Convert the string `"50"` into a number.
// let a="50"
// console.log(Number(a));
// // 2. Convert the number `100` into a string.
// let b=100;
// console.log(String(b));
// // 3. Convert `"true"` into a boolean.
// let c="true";
// console.log(typeof(Boolean(c)));
// // 4. Check the output of:
// // - `"5" + 2`
// let jja="5"
// let jjb=2;
// console.log(jja+jjb);
// // - `"5" - 2`
// let jjc="5"
// let jjd=2;
// console.log(jjc-jjd);
// // - `true + 1`
// let jje=true
// let jjf=1
// console.log(jje+jjf);
// // 1. Create a variable with value `"123abc"` and convert it into a number.
// let Value="123abc";
// console.log(Number(Value));
// // 2. Use `parseInt()` on `"500px"`.
// let i=parseInt("500px")
// console.log(i);

// // ---

// ## Operators

// 1. Add two numbers and print the result.
// let a = 10;
// let b = 2;
// console.log("a + b =", a + b);    // a + b = 12
// 2. Find the remainder when 25 is divided by 4.
// let a =25
// let b=4
// // console.log(a%b);

// // // 3. Find the square of a number using exponent operator.
// // // let a=2;
// // // let b=4;
// // // console.log(a**b);
// // // 4. Increment a variable using `++`.
// // // let a=100;
// // // a++;
// // // console.log(a);
// // // 5. Decrement a variable using `-`.
// // let b=10;
// // b--;
// // console.log(b);

// // 6. Use `+=` operator to increase a variable by 20.
// // let a=30
// // console.log(a+=20);

// // 7. Compare two numbers using `>`, `<`, `>=`, `<=`.

// let a=10;
// let b=20;
// console.log(a>b)
// console.log(a<b)
// console.log(a>=b)
// console.log(a<=b)
// // 8. Check if two values are strictly equal using `===`.
// let c="100";
// let d=100;
// console.log(c===d)
// // 9. Compare `"10"` and `10` using both `==` and `===`.
// let e="10"
// let f=10;
// console.log(e==f);
// console.log(e===f);
// // 10. Create two boolean variables and test `&&`, `||`, and `!`.
// let jja=10;
// let jjb=20;
// console.log(a>b && b>a);
// console.log(a>b || b>a); 
// console.log(!jja);
// // ---




// // ## Strings

// // 1. Create a string and print its length.
// let a="Mehrouf"
// console.log(a.length);
// // 2. Convert a string into uppercase.
// let b="Mehrouf"
// console.log(b.toUpperCase());
// // 3. Convert a string into lowercase.
// let c="Mehrouf"
// console.log(c.toLowerCase());
// // 4. Check if a string includes the word `"JavaScript"`.
// let d="i have a love hate relationship with JavaScript";
// console.log(d.includes("JavaScript"))
// // 5. Extract the word `"World"` from `"Hello World"`.
// let e="Hello World";
// console.log(e.replace("World","js"))
// // 6. Replace `"apple"` with `"mango"` in a sentence.
// let hi="hello apple"
// console.log(hi.replace("apple","mango"))
// // 7. Split `"HTML,CSS,JS"` into an array.
// let p="HTML,CSS,JS"
// console.log(p.split(","))
// // 8. Remove extra spaces from a string.
// let r="  sdon  ";
// console.log(r.trim());
// // 9. Repeat the word `"Hi"` 5 times.
// let u="acv"
// console.log(u.repeat(10));
// // 10. Print the first character of a string.
// let k="sdgdsg"
// console.log(k.charAt())

// // 11. Use template literals to print:`"My name is Aman and I am 20 years old"`
// let name="Mehrouf"
// let age=24;
// console.log(`my name is ${name} and I am ${age} years old`);




// // ## Numbers & Math

// // 1. Round `4.7` using `Math.round()`.
// let num=4.7;
// console.log(Math.round(num))
// // 2. Find the square root of 81.
// console.log(Math.sqrt(num));
// // 3. Find the maximum number from `10, 20, 5, 99`.

// console.log(Math.max(10,20,5,99))
// // 4. Generate a random number between 1 and 10.
// console.log(Math.floor(Math.random(1,2,3,4,5,6,7,8,9,10)))

// // 5. Convert `"99.99"` into an integer.
// console.log(Number.isInteger(99.99))
// // 6. Check whether `25` is an integer or not.
// console.log(Number.isInteger(25))
// // 7. Use `toFixed(2)` on `3.141592`.
// const sup=3.141592;
// console.log(sup.toFixed(2))

// // ---




// // ## Conditionals

// // 1. Check whether a number is positive or negative.
// let TheNum=1;
// if(TheNum>=0){
//     console.log("The number is Positive");
// }else{
//     console.log("The number is negative");
// }
// // 2. Check whether a number is even or odd.
// let a=22;
// if(a%2===0){
// console.log("the number is even")
// }else{
//     console.log("the number is odd")
// }
// // 3. Check whether a person is eligible to vote.
// let Name="Manu"
// let age=2;
// if(age>=18){
//     console.log("the person is eligible to vote")
// }else{
//     console.log("the person is not eligible to vote")
// }
// // 4. Find the largest among two numbers.
// let num1=20
// let num2=30
// if(num1>num2){
//     console.log("num1 is greater than num2")
// }else if(num2>num1){
//     console.log("num2 is greater than num1")
// }else{
//     console.log("both are equal")
// }
// // 5. Find the largest among three numbers.
// const ki=20
// const ko=25
// const kl=30
// if(ki>ko && ki>kl){
//     console.log("k1 is the largest")
// }else if(ko>ki && ko>kl){
//     console.log("ko is the largest")
// }else{
//     console.log("kl is largest")
// }
// // 6. Check whether a year is a leap year.
// let year=1020
// if(year%4===0){
//     console.log("this is a leap year")
// }else {
//     console.log("its not a leap year")
// }
// // 7. Check whether a number is divisible by both 3 and 5.
// let bleh=15;
// if(bleh%3===0 && bleh%5===0){
//     console.log("the num is divisible by 3 and 5");
// }else{
//     console.log("Nope the number is not divisible by 3 and 5")
// }
// // 8. Create a simple grading system:
// - 90+ → A
// - 75+ → B
// - 50+ → C
// - below 50 → Fail

// const score=Number(prompt("Enter the score"));
// if(score>=90 && score<=100){
//     console.log("its an A grade");
// }else if(score>=75 && score<=89){
//     console.log("its a B grade")
// }else if(score>=50 && score<=74){
//     console.log("its a C grade")
// }else{
//     console.log("fail")
// }


// 1. Check whether a character is a vowel or consonant.
// let r=prompt("Enter a Charecter");
// if(r==="a" || r==="e" || r==="i" ||r==="o" || r==="u"){
//     console.log(`The Entered charecter is a vowel`);
// }else{
//     console.log("its a consonant")
// }


// // 2. Create a calculator using `switch` statement.
// let num1=Number(prompt("Enter the number"));
// let Operant=prompt("enter the operator +,-,*,%,/")
// let num2=Number(prompt("Enter the number"))


// switch(Operant){
//     case "+":
//         console.log(num1 + num2);
//         break;
//     case "-":
//         console.log(num1-num2);
//         break;
//     case "*":
//         console.log(num1*num2);
//         break;
//     case "%":
//         if(num1%2===0){
//             console.log("its a even number")
//         }else{
//             console.log("its an odd number")
//         }
//         break;
//     case "/":
//         if(num1!==0){
//             console.log(num1/num2)
//         }else{
//             console.log("Error division by 0")
//         }
//         break;
//     default:
//         console.log("invalid input")
// }

// // 3. Print the day name based on a number (1–7).
// let day=prompt("Enter the number of the day in a week");
// switch(day){
//     case 1:
//         console.log("Sunday");
//         break;
//      case 2:
//         console.log("Monday");
//         break;
//      case 3:
//         console.log("Tuesday");
//         break;
//      case 4:
//         console.log("Wednesday");
//         break;
//      case 5:
//         console.log("Thursday");
//         break;
//      case 6:
//         console.log("Friday");
//         break;
//      case 7:
//         console.log("Saturday");
//         break;

// }

// // 4. Check whether a username is `"admin"` and password is `"1234"`.
// let username=prompt("Enter the username");
// let password=prompt("Enter the password");
// if(username==="admin" && password==="1234"){
//     console.log("Logged in")
// }else{
//     console.log("Invalid user id or password");
// }
// // ---

// // ## Ternary Operator

// // // 1. Check whether a number is even or odd using ternary operator.
// // let value=Number(prompt("Enter the number"));
// // console.log(value%2===0 ? "its an even numer":"its an odd number");

// // // 2. Check whether age is above 18 using ternary operator.
// // let age=Number(prompt("Enter the Age"));
// // console.log(age>=18?"you are above 18":"you are not above 18");

// // 3. Find the greater number between two values using ternary operator.
// let val1=Number(prompt("Enter the 1st value"));
// let val2=Number(prompt("Enter the 2nd value"));
// console.log(val1>val2?"Value1 is greater than value 2":val1<val2?"Value2 is greater than value1":"both are equal"); 


// ---

// ## Mixed Practice Questions

// 1. Create a mini biodata program using variables and template literals.
    // let name=prompt("Enter your name");
    // let age=Number(prompt("Enter your age"));
    // let qualification=prompt("Enter your qualification");
    // let loc=prompt("Enter your location");
    // console.log(`Hello my name is ${name}, and i am ${age} years of age, and my qualificatios are im a ${qualification} graduate, and my location is ${loc}`);
// 2. Calculate the area of a rectangle.
// let length=Number(prompt("Enter the lenght of the rectangle"));
// let width=Number(prompt("Enter the width of the rectangle"));
// let area=console.log(`area of the rectangle is ${length*width} where lenght is ${length} and width is ${width}`);
// 3. Calculate the simple interest.
// let Amount=Number(prompt("Enter the Amount"));
// let intrest=Number(prompt("Enter your intrest"));
// let time=Number(prompt("Enter the time (in years)"));

// let calc=(Amount*intrest*time)/100;
// console.log(calc);

// 4. Convert temperature from Celsius to Fahrenheit.
// let c=Number(prompt("Enter the temp in Celsius"));
// let f=(c*9/5)+32;
// console.log(`the temp is ${f} Fahrenheit`);

// 5. Convert kilometers into meters.
// let kilometers=Number(prompt("Enter the Kilometer"));
// let meters=(kilometers*1000);
// console.log(`${kilometers} km is ${meters} in meters`);


// // 6. Calculate total marks and percentage of 5 subjects.
// const OutOf=500;
// let sub1=Number(prompt("Enter the marks of sub1"));
// let sub2=Number(prompt("Enter the marks of sub2"));
// let sub3=Number(prompt("Enter the marks of sub3"));
// let sub4=Number(prompt("Enter the marks of sub4"));
// let sub5=Number(prompt("Enter the marks of sub5"));
// const Total=(sub1+sub2+sub3+sub4+sub5);
// const percentage=(Total/OutOf)*100;
// console.log(`The total of all subject you scored are ${Total} and the percentage you got is ${percentage}`);


// // 7. Calculate electricity bill based on units consumed.
// let units=Number(prompt("Enter the units used"));
// const rate1=10;
// const rate2=20;
// const rate3=25;
// let bill;
// if(units<=100){
//     bill=units*rate1;
// }else if(units<=200){
//     bill=100*rate1+(units-100)*rate2;
// }else if(units>=200){
//   bill=100*rate1+100*rate2+(units-200)*rate3;
// }
// console.log(`your bill will be ${bill}`)


// 8. Create a username generator using first name and birth year.


// let FirstName=prompt("Enter the FirstName");
// let DOB=Number(prompt("Enter date of birth"));
// let username=(FirstName+DOB);
// console.log(username.toLowerCase());

// 9. Check whether a string starts with a specific letter.
// let test="Manu is Anyas love"
// console.log(test.startsWith("Manu"))


// 10. Count the total characters in a sentence excluding spaces.
// let a="Hey, how are you all doing"
// let b=a.replaceAll(" ","");
// console.log(b,length);
// ---


// ## Logical Thinking Questions

// 1. Take two numbers and print which one is greater.
// let a=Number(prompt("Enter the number"));
// let b=Number(prompt("Enter the number"));
// console.log(Math.max(a,b));
// 2. Check whether a number lies between 10 and 50.
// let a=Number(prompt("Enter a number"));
// if(a>=10 && a<=50){
// console.log("Yes the Number lies between 10 and 50")
// }else{
//     console.log("NO it doesnt lie between 10 and 50")
// }
// 3. Check whether a password length is greater than 8.

// let password=prompt("Enter the password");
// if(password.length>8){
// console.log("The password length is greater than 8")
// }else{
//     console.log("The passwords length is not above 8")
// }


// 4. Check if a person can drive:
// - age > 18
// - has license = true

// let age=Number(prompt("Enter your age"));
// let license=confirm("Do you have a license");
// if(age>18 && license){
//     console.log("Eligile to drive")
// }else{
//     console.log("Not Eligible to drive")
// }


// // 1. Check whether a number is divisible by 2, 3, or both.
// let a=Number(prompt("Enter a number"));
// if(a%2===0 && a%3===0){
// console.log("a is divisible by both 2 and 3")
// }else if(a%2===0 && a%3!==0){
// console.log("a is divisible by 2 but not 3")
// }else if(a%2!==0 && a%3===0){
// console.log("a is not divisible by 2 but is with 3")
// }else{
//     console.log("a is not divisible to both 2 and 3")
// }
// 2. Print `"Good Morning"`, `"Good Afternoon"`, or `"Good Evening"` based on time.
// let time=Number(prompt("Enter the time"));
// if(time>=5 && time<=11){
// console.log("Good morning")
// }else if(time>=12 && time<=16){
// console.log("Good afternoon")
// }else if(time>=17 && time<=23){
// console.log("Good evening")
// }else{
//     console.log("Invalid number")
// }
// 3. Find whether a number is a multiple of 10.
// let a=Number(prompt("Enter the number"));
// if(a%10===0){
// console.log("a is a multiple of 10")
// }else{
//     console.log("a is not the multiple of 10")
// }

// 4. Create a simple discount calculator.

// let price = Number(prompt("Enter the original price"));
// let discount = Number(prompt("Enter the discount percentage"));
// let discountamount=(price*discount)/100;
// let finalprice=(price-discountamount);
// console.log(`the final price will be ${finalprice}`)


// 5. Check whether a product is in stock.
// let stock=true;
// if(stock){
//     console.log("Available")
// }else{
//     console.log("Not available")
// }


// // 6. Calculate final bill after GST.
// let price=Number(prompt("Enter the price"))
// let gst=Number(prompt("Enter the Gst"))
// let finalprice=(price*gst)/100;
// let fprice=price+gst;
// console.log(`Final price inlcuded gst is ${fprice}`)

// ---
