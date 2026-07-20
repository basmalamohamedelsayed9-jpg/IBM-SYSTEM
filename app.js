let form = document.querySelector("form")
// console.log(form)
let input = document.querySelector("input")
let input1 = document.querySelector("#weight")
let input2 = document.querySelector("#height")
let btn = document.querySelector("#calculateBtn")
let bmiValue = document.querySelector("#bmiValue")
let bmiStatus = document.querySelector("#bmiStatus")
form.addEventListener("submit", (e) => {
    e.preventDefault()
    let weight = input1.value
    let height = input2.value
    let heightInMeter = height / 100;
    let bmi = weight / (heightInMeter * heightInMeter);
    bmiValue.innerHTML = `
  ${bmi}
  `
    if (bmi < 18.5) {
        bmiStatus.textContent = `Underweight`
        bmiStatus.style.color = "#3B82F6"
        // console.log("Underweight")
    }
    else if (bmi > 18.5 && bmi < 25) {
        bmiStatus.textContent = `Normal Weight`
        bmiStatus.style.color = " #22C55E"
        //  console.log("Normal Weight")
    }
    else if (bmi > 25 && bmi < 30) {
        bmiStatus.textContent = `Overweight`
        bmiStatus.style.color = " #F59E0B"
        //  console.log("Overweight")
    }
    else {
        bmiStatus.textContent = `Obese`
        bmiStatus.style.color = "red"
        // console.log("Obese")
    }

    input1.value = ""
    input2.value = ""
})

// function calc() {
//     let heightInMeter = height / 100;
//     let bmi = weight / (heightInMeter * heightInMeter);
// }





