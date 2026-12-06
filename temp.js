
function convertTemperature() {

    let temperature = document.getElementById("temperature").value;
    let fromUnit = document.getElementById("fromUnit").value;
    let toUnit = document.getElementById("toUnit").value;
    let result = document.getElementById("result");

    // Input validation
    if (temperature.trim() === "") {
        result.style.color = "red";
        result.innerHTML = "Please enter a temperature value.";
        return;
    }

    let value = Number(temperature);

    if (!Number.isFinite(value)) {
        result.style.color = "red";
        result.innerHTML = "Please enter a valid temperature.";
        return;
    }

    // Validate absolute zero
    if (fromUnit === "Kelvin" && value < 0) {
        result.style.color = "red";
        result.innerHTML = "Kelvin cannot be negative.";
        return;
    }

    if (fromUnit === "Celsius" && value < -273.15) {
        result.style.color = "red";
        result.innerHTML = "Temperature is below absolute zero.";
        return;
    }

    if (fromUnit === "Fahrenheit" && value < -459.67) {
        result.style.color = "red";
        result.innerHTML = "Temperature is below absolute zero.";
        return;
    }

    let celsius;

    // Convert source temperature to Celsius
    if (fromUnit === "Celsius") {
        celsius = value;
    }
    else if (fromUnit === "Fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    }
    else {
        celsius = value - 273.15;
    }

    let converted;

    // Convert Celsius to target unit
    if (toUnit === "Celsius") {
        converted = celsius;
    }
    else if (toUnit === "Fahrenheit") {
        converted = (celsius * 9 / 5) + 32;
    }
    else {
        converted = celsius + 273.15;
    }

    result.style.color = "#2c7a3f";
    result.innerHTML =
        "Converted Temperature: " +
        converted.toFixed(2) + " " +
        getUnitSymbol(toUnit);
}

function getUnitSymbol(unit) {
    if (unit === "Celsius") return "°C";
    if (unit === "Fahrenheit") return "°F";
    return "K";
}

function resetConverter() {
    document.getElementById("temperature").value = "";
    document.getElementById("fromUnit").value = "Celsius";
    document.getElementById("toUnit").value = "Fahrenheit";
    document.getElementById("result").innerHTML = "";
}
