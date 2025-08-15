"use strict";

const tipButtons = document.querySelectorAll(".tip-button");
const billInput = document.querySelector("#bill");
const people = document.querySelector(".people-input");
const custom = document.querySelector("#custom");
const zero = document.querySelector(".zero");
const reset = document.querySelector(".reset");
const tipAmount = document.querySelector(".tip-amount-per-person");
const total = document.querySelector(".total-per-person");

let billAmount = 0,
  NoofPeople = 0,
  TipPercentage = 0,
  calcTipPerPerson = 0,
  calcTotalPerPerson = 0;

// ------------------ bill Input ----------------
billInput.addEventListener("input", (e) => {
  const value = Number(billInput.value);
  if (value < 0 || e.data === "-") billInput.value = "";
  else {
    billAmount = value;
    if (billAmount && NoofPeople && TipPercentage) {
      tipCalc();
      enableResetButton();
    }
  }
});

// ----------------- No of People Input -----------------
people.addEventListener("input", (e) => {
  const value = Number(people.value);
  if (e.data === "-" || value < 0) {
    people.value = "";
  } else if (value === 0) {
    zero.classList.remove("hidden");
    people.classList.remove("input-hover");
    people.classList.remove("input-focus");
    people.classList.add("input-error");
    NoofPeople = 0;
  } else {
    zero.classList.add("hidden");
    people.classList.add("input-hover");
    people.classList.add("input-focus");
    people.classList.remove("input-error");
    NoofPeople = value;
    if (billAmount && NoofPeople && TipPercentage) {
      tipCalc();
      enableResetButton();
    }
  }
});

// --------------- tip buttons Input ----------------
for (let i = 0; i < tipButtons.length; i++) {
  tipButtons[i].addEventListener("click", function () {
    tipButtons[i].classList.toggle("click-button");
    tipButtons[i].classList.toggle("tip-button-hover");
    custom.value = "";
    for (let u = 0; u < tipButtons.length; u++) {
      if (u !== i) {
        tipButtons[u].classList.remove("click-button");
        tipButtons[u].classList.add("tip-button-hover");
      }
    }
    if (i === 0 || i === 1 || i === 2) TipPercentage = (i + 1) * 5;
    else if (i === 3) TipPercentage = 25;
    else if (i === 4) TipPercentage = 50;

    if (billAmount && NoofPeople && TipPercentage) {
      tipCalc();
      enableResetButton();
    }
  });
}

// -------------------Custom click--------------------
custom.addEventListener("click", () => {
  for (let u = 0; u < tipButtons.length; u++) {
    tipButtons[u].classList.remove("click-button");
    tipButtons[u].classList.add("tip-button-hover");
  }
  TipPercentage = 0;
});

// ------------------Custom Input ------------------
custom.addEventListener("input", function (e) {
  for (let u = 0; u < tipButtons.length; u++) {
    tipButtons[u].classList.remove("click-button");
    tipButtons[u].classList.add("tip-button-hover");
  }
  const value = Number(custom.value);
  if (e.data === "-" || value <= 0) {
    custom.value = "";
  } else {
    TipPercentage = value;
    if (billAmount && NoofPeople && TipPercentage) {
      tipCalc();
      enableResetButton();
    }
  }
});

// ------------- Tip Calculations Functino--------------
function tipCalc() {
  const caclPercentage = (billAmount * TipPercentage) / 100;
  calcTipPerPerson = caclPercentage / NoofPeople;
  calcTotalPerPerson = (billAmount + caclPercentage) / NoofPeople;

  tipAmount.textContent = Number(calcTipPerPerson.toFixed(2));
  total.textContent = Number(calcTotalPerPerson.toFixed(2));
}

// ---------------------- Reset Button --------------------
// ---------------------- Enable Reset Button ------------
function enableResetButton() {
  reset.classList.remove("Dark-Green-900");
  reset.classList.add("Green-400");
  reset.classList.add("tip-button-hover");
  reset.style.cursor = "pointer";

  reset.removeEventListener("click", resetClick);
  reset.addEventListener("click", resetClick);
}

// ---------------------- Click Reset Button ------------
function resetClick() {
  billAmount = 0;
  NoofPeople = 0;
  TipPercentage = 0;
  calcTipPerPerson = 0;
  calcTotalPerPerson = 0;

  billInput.value = "";
  custom.value = "";
  people.value = "";
  for (let u = 0; u < tipButtons.length; u++) {
    tipButtons[u].classList.remove("click-button");
    tipButtons[u].classList.add("tip-button-hover");
  }
  reset.classList.add("Dark-Green-900");
  reset.classList.remove("Green-400");
  reset.classList.remove("tip-button-hover");
  reset.style.cursor = "not-allowed";

  tipAmount.textContent = 0.0;
  total.textContent = 0.0;
  disableReset();
}

// ---------------------- Disable Reset Button ------------
function disableReset() {
  reset.removeEventListener("click", resetClick);
}
