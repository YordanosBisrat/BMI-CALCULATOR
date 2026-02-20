let selectedGender = "";

function selectGender(g) {
    selectedGender = g;

    document.getElementById("male").classList.remove("active");
    document.getElementById("female").classList.remove("active");

    document.getElementById(g).classList.add("active");
}

function calculateBMI() {
    let h = document.getElementById("height").value;
    let w = document.getElementById("weight").value;

    if (h === "" || w === "") {
        alert("Please enter height and weight");
        return;
    }

    h = h / 100;  
    let bmi = (w / (h * h)).toFixed(2);
    document.getElementById("bmiValue").textContent = bmi;

    let status = "";
    if (bmi < 18.5) status = "Underweight";
    else if (bmi < 25) status = "Normal";
    else if (bmi < 30) status = "Overweight";
    else status = "Obese";

    document.getElementById("bmiStatus").textContent = status;

    
    let savedData = {
        gender: selectedGender,
        height: document.getElementById("height").value,
        weight: document.getElementById("weight").value,
        bmi: bmi,
        status: status
    };

    localStorage.setItem("bmiData", JSON.stringify(savedData));
    console.log("Saved BMI data:", localStorage.getItem("bmiData"));
}