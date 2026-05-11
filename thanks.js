"use strict";
const thanksBtn = document.getElementById("thankBtn");
console.log(thanksBtn);
const savingRating = localStorage.getItem("userRating");

if (savingRating) {
  thanksBtn.textContent = `You selected ${savingRating} out of 5 `;
} else {
  thanksBtn.textContent = `no rating`;
}

// i'm not suppose to do it like this because of the buttons
// console.log(rating);
// if (box1.style.backgroundColor === "white") {
//   thankBtn.style.color = "orange";
//   thankBtn.textContent = "You just selected 1 out of 5";
// } else if (box2.style.backgroundColor === "white") {
//   thankBtn.style.color = "orange";
//   thankBtn.textContent = "You just selected  2 out of  5";
// } else if (box3.style.backgroundColor === "white") {
//   thankBtn.style.color = "orange";
//   thankBtn.textContent = "You just selected 3 out of 5";
// } else if (box4.style.backgroundColor === "white") {
//   thankBtn.style.color = "orange";
//   thankBtn.textContent = "You just selected 4 out of 5";
// } else if (box5.style.backgroundColor === "white") {
//   thankBtn.style.color = "orange";
//   thankBtn.textContent = "You just selected 5 out of 5";
//   rating = 5;
// }
