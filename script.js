// GENERATE RANDOM ID
function generateID(){
    return "APT" + Math.floor(Math.random() * 100000);
}

// BOOK APPOINTMENT
const form = document.getElementById("appointmentForm");

if(form){
form.addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let department = document.getElementById("department").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    let selectedDate = new Date(date);
    let day = selectedDate.getDay();

    if(day === 0){
        document.getElementById("message").innerText = "Hospital closed on Sunday!";
        return;
    }

    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    let appointmentID = generateID();

    appointments.push({
        id: appointmentID,
        name,
        email,
        department,
        date,
        time,
        status: "Pending"
    });

    localStorage.setItem("appointments", JSON.stringify(appointments));

    document.getElementById("message").innerText =
        "Appointment Sent! Your Appointment ID is: " + appointmentID;

    form.reset();
});
}

// CHECK STATUS
function checkStatus(){
    let id = document.getElementById("trackID").value;
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    let found = appointments.find(appt => appt.id === id);

    if(found){
        document.getElementById("statusMessage").innerText =
            "Status: " + found.status;
    } else {
        document.getElementById("statusMessage").innerText =
            "Invalid Appointment ID";
    }
}

// ADMIN LOGIN
function login(){
    let user = document.getElementById("adminUser").value;
    let pass = document.getElementById("adminPass").value;

    if(user === "admin" && pass === "1234"){
        document.getElementById("loginDiv").style.display = "none";
        document.getElementById("adminPanel").style.display = "block";
        showAppointments();
    } else {
        document.getElementById("loginMsg").innerText = "Invalid Login!";
    }
}

// SHOW APPOINTMENTS
function showAppointments(){
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    let container = document.getElementById("appointmentsList");
    container.innerHTML = "";

    appointments.forEach((appt, index)=>{
        container.innerHTML += `
            <div style="background:white;margin:10px;padding:10px;">
                <p><b>ID:</b> ${appt.id}</p>
                <p><b>Name:</b> ${appt.name}</p>
                <p><b>Department:</b> ${appt.department}</p>
                <p><b>Date:</b> ${appt.date}</p>
                <p><b>Time:</b> ${appt.time}</p>
                <p><b>Status:</b> ${appt.status}</p>
                <button onclick="confirmAppointment(${index})">Confirm</button>
            </div>
        `;
    });
}

// CONFIRM APPOINTMENT
function confirmAppointment(index){
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    appointments[index].status = "Confirmed by Doctor";
    localStorage.setItem("appointments", JSON.stringify(appointments));
    showAppointments();
}