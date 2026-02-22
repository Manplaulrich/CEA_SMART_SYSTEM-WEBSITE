let lightOn = false;
let doorLocked = true;
let securityActive = false;
let alarmActive = false;


// function toggleLight() {
//     lightOn = !lightOn;
//     document.getElementById("lightStatus").textContent = lightOn ?  "ON" : "OFF";
// }

function toggleLight() {
    lightOn = !lightOn;
    let lightStatus = document.getElementById("lightStatus");
    lightStatus.textContent = lightOn ? "ON" : "OFF";
    lightStatus.style.color = lightOn ? "green" : "red";
}

// function changeTemp(value) {
//    let temp= document.getElementById("tempValue").textContent = value;
//    let heater=document.getElementById("heaterValue").textContent = temp;
// }

// function heaterchange(value) {
//     let temp= document.getElementById("tempValue").textContent = value;
//     let heater=document.getElementById("heaterValue").textContent = value == temp ? temp : value -1;
    
// }

function changeTemp(value) {
    let tempElement = document.getElementById("tempValue");
    let heaterElement = document.getElementById("heaterValue");
    
    // Update temperature value
    tempElement.textContent = value;
    
    // Get current heater value
    let currentHeater = parseInt(heaterElement.textContent);
    
    // If heater is greater than new temperature, reduce heater to match temperature
    if (currentHeater > value) {
        heaterElement.textContent = value;
    }
    // If heater is less than or equal to temperature, keep heater as is
    // (heater should not increase automatically when temperature changes)
}

function heaterchange(value) {
    let tempElement = document.getElementById("tempValue");
    let heaterElement = document.getElementById("heaterValue");
    
    // Get current temperature value
    let currentTemp = parseInt(tempElement.textContent);
    
    // Ensure heater value never exceeds temperature
    if (value <= currentTemp) {
        heaterElement.textContent = value;
    } else {
        // If attempted value exceeds temperature, set heater to temperature
        heaterElement.textContent = currentTemp;
        // Optionally show an alert or feedback
        console.log("Heater cannot exceed current temperature!");
        alert("Heater setting cannot be higher than the temperature!");
    }
}

function toggleDoor() {
    doorLocked = !doorLocked;
    let doorStatus = document.getElementById("doorStatus");
    doorStatus.textContent = doorLocked ? "Locked" : "Unlocked";
    doorStatus.style.color = doorLocked ? "green" : "red";
}

function toggleSecurity() {
    securityActive = !securityActive;
    let securityStatus = document.getElementById("securityStatus");
    securityStatus.textContent = securityActive ? "Active" : "Inactive";
    securityStatus.style.color = securityActive ? "green" : "red";
}


const username = localStorage.getItem("userName");

if(!username) {
    // If no user stored, go back to login
    window.location.href = "login.html";
} else {
    document.getElementById("welcomeText").textContent =
        "Welcome, " + username + " 👋";
}

function logout() {
    localStorage.removeItem("userName");
    window.location.href = "login.html";
}