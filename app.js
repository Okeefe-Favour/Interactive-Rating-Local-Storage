"use strict";
const Btnbot = document.querySelector(".buttons");
const box1 = document.getElementById("box1");
const box2 = document.getElementById("box2");
const box3 = document.getElementById("box3");
const box4 = document.getElementById("box4");
const box5 = document.getElementById("box5");
const submitBtn = document.getElementById("submitBtn");
const overAll = document.getElementById("container");
const thanks = document.getElementById("thank-you-container");
const thankBtn = document.getElementById("thankBtn");

let rating;

function handleClick1(e) {
  e.preventDefault();
  console.log(e);
  const Econt = e.target.textContent;
  console.log(Econt);

  if (Econt === "1") {
    box1.style.backgroundColor = "white";
    box2.style.backgroundColor = "hsl(217, 12%, 63%)";
    box3.style.backgroundColor = "hsl(217, 12%, 63%)";
    box4.style.backgroundColor = "hsl(217, 12%, 63%)";
    box5.style.backgroundColor = "hsl(217, 12%, 63%)";
    rating = 1;
  } else if (Econt === "2") {
    box2.style.backgroundColor = "white";
    box1.style.backgroundColor = "hsl(217, 12%, 63%)";
    box3.style.backgroundColor = "hsl(217, 12%, 63%)";
    box4.style.backgroundColor = "hsl(217, 12%, 63%)";
    box5.style.backgroundColor = "hsl(217, 12%, 63%)";
    rating = 2;
  } else if (Econt === "3") {
    console.log("seting rating to 3");
    box3.style.backgroundColor = "white";
    box1.style.backgroundColor = "hsl(217, 12%, 63%)";
    box2.style.backgroundColor = "hsl(217, 12%, 63%)";
    box4.style.backgroundColor = "hsl(217, 12%, 63%)";
    box5.style.backgroundColor = "hsl(217, 12%, 63%)";
    rating = 3;
  } else if (Econt === "4") {
    box4.style.backgroundColor = "white";
    box3.style.backgroundColor = "hsl(217, 12%, 63%)";
    box2.style.backgroundColor = "hsl(217, 12%, 63%)";
    box5.style.backgroundColor = "hsl(217, 12%, 63%)";
    box1.style.backgroundColor = "hsl(217, 12%, 63%)";
    rating = 4;
  } else if (Econt === "5") {
    box5.style.backgroundColor = "white";
    box4.style.backgroundColor = "hsl(217, 12%, 63%)";
    box3.style.backgroundColor = "hsl(217, 12%, 63%)";
    box2.style.backgroundColor = "hsl(217, 12%, 63%)";
    box1.style.backgroundColor = "hsl(217, 12%, 63%)";
    rating = 5;
  }

  if (rating) {
    localStorage.setItem("userRating", rating);
  }
}

box4.addEventListener("click", handleClick1);
box1.addEventListener("click", handleClick1);
box2.addEventListener("click", handleClick1);
box3.addEventListener("click", handleClick1);
box5.addEventListener("click", handleClick1);

function Click(e) {
  e.preventDefault();
  window.location.href = "thanks.html";
}
submitBtn.addEventListener("click", Click);
// first of all submit was just to take me to the other page.
/*
  submitBtn.style.backgroundColor = "white";
  // overAll.style.display = "none";

  // console.log(rating);
  if (box1.style.backgroundColor === "white") {
    // thankBtn.style.color = "orange";
    // thankBtn.textContent = "You just selected 1 out of 5";
  } else if (box2.style.backgroundColor === "white") {
    // thankBtn.style.color = "orange";
    // thankBtn.textContent = "You just selected  2 out of  5";
  } else if (box3.style.backgroundColor === "white") {
    // thankBtn.style.color = "orange";
    // thankBtn.textContent = "You just selected 3 out of 5";
  } else if (box4.style.backgroundColor === "white") {
    // thankBtn.style.color = "orange";
    // thankBtn.textContent = "You just selected 4 out of 5";
  } else if (box5.style.backgroundColor === "white") {
    // thankBtn.style.color = "orange";
    // thankBtn.textContent = "You just selected 5 out of 5";
    // thankyouContainer.style.display = "flex";
    // rating = 5;
  }
  // console.log("final rating", rating);

  // if (rating > 0) {
  // localStorage.setItem("userRating", rating);
  // } else {
    //   alert("Please select rating");
    // }*/
// window.location.href = "thanks.html";
// }
// submitBtn.addEventListener("click", Click);
