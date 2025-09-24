const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const height = parseInt(document.querySelector("#height").value);
  const weight = parseInt(document.querySelector("#weight").value);
  const result = document.querySelector("#result");

  if (isNaN(height) || height <= 0) {
    alert("Please provide a valid height");
    return;
  }

  if (isNaN(weight) || weight <= 0) {
    alert("Please provide a valid weight");
    return;
  }

  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);
  if (bmi < 18.6) {
    result.innerHTML = `<span>Your BMI is ${bmi}, you are under-weight</span>`;
  } else if (bmi >= 18.6 && bmi <= 34.6) {
    result.innerHTML = `<span>Your BMI is ${bmi},you are Normal Weight</span>`;
  } else {
    result.innerHTML = `<span>Your BMI is ${bmi},you are Over weight</span>`;
  }
});
