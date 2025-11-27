// function power(a, b) {
//     let result = 1;
//     for (let i = 1; i <= b; i++) {
//         result *= a;
//     }
//     return result;
// }
// console.log(power(2, 5)); 


// Q #2
// function isLeapYear(year) {
//     if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
//         return true;
//     }
//     return false;
// }
// console.log(isLeapYear(2020)); // true


// // Q #3
// function calcS(a, b, c) {
//     return (a + b + c) / 2;
// }

// function calcArea(a, b, c) {
//     let S = calcS(a, b, c);
//     let area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
//     return area;
// }

// console.log(calcArea(3, 4, 5)); // 6
  

// Q #4

// function average(m1, m2, m3) {
//     return (m1 + m2 + m3) / 3;
// }

// function percentage(m1, m2, m3) {
//     let total = m1 + m2 + m3;
//     return (total / 300) * 100;
// }

// function mainFunction() {
//     let m1 = 80, m2 = 75, m3 = 90;

//     let avg = average(m1, m2, m3);
//     let per = percentage(m1, m2, m3);

//     console.log("Average =", avg);
//     console.log("Percentage =", per + "%");
// }

// mainFunction();


// // Q #5

// function countDoubleVowels(str) {
//     let count = 0;

//     for (let i = 0; i < str.length - 1; i++) {
//         let pair = str[i] + str[i+1];

//         switch (pair) {
//             case "aa": case "ae": case "ai": case "ao": case "au":
//             case "ea": case "ee": case "ei": case "eo": case "eu":
//             case "ia": case "ie": case "ii": case "io": case "iu":
//             case "oa": case "oe": case "oi": case "oo": case "ou":
//             case "ua": case "ue": case "ui": case "uo": case "uu":
//                 count++;
//                 break;
//         }
//     }
//     return count;
// }

// console.log(countDoubleVowels("Pleases read this application and give me gratuity"));
