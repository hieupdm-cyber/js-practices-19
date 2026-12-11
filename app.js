const form = document.getElementById("form")

form.addEventListener("submit", function(e) {
    e.preventDefault()

    const height = document.getElementById("height").value
    const weight = document.getElementById("weight").value
    const result = document.getElementById("result")

    try {
        const cal = calBMI(height, weight)
        result.textContent = cal
    } catch (error) {
        result.textContent = error.message
    }

})

function calBMI(height, weight) {
    if (height <= 0 || weight <= 0) {
        throw new Error("Height and weight must be greater than 0.");
    }

    const bmi = weight / (height**2)
    const result = sort(bmi)
    return result
}

function sort(bmi) {
    let result = ""
    if (bmi < 18.5) {
        result = "Underweight"
    } else if (bmi < 25.0) {
        result = "Normal"
    } else if (bmi < 30.0) {
        result = "Overweight"
    } else {
        result = "Obese"
    }

    return result
}