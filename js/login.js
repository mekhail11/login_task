const mail = document.getElementById("mail");
const pass = document.getElementById("pass");

let users = [];

if (localStorage.getItem("users") != null) {
    users = JSON.parse(localStorage.getItem("users"));
}

function logining() {
    if (mail.value != "" && pass.value != "") {
        
        if ( users.find(user => user.mail === mail.value) && users.find(user => user.pass === pass.value)) {
            
        alert(`Login Success`);
        localStorage.setItem("currentUser", mail.value);
        window.location.href = "home.html";

        } else {
            alert(`Email or Password is incorrect`);
        }

    } else {
        alert(`Please enter Email and Password`);
    }
}
