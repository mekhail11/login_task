const userName = document.getElementById("userName");
const mail = document.getElementById("mail");
const pass = document.getElementById("pass");

let users = [];

if (localStorage.getItem("users") != null) {
    users = JSON.parse(localStorage.getItem("users"));
}

function regUsers() {
    if (userName.value != ""  && mail.value != "" && pass.value != "") {
        let user = {
            userName: userName.value,
            mail: mail.value,
            pass: pass.value,
        };

        if (checkEmail(mail.value)) {
            alert("Email already exists");
            return;
        }

        users.push(user);
        localStorage.setItem("users" , JSON.stringify(users));  

        alert(`Success`);
        localStorage.setItem("currentUser", mail.value);
        window.location.href = "index.html";
    } else {
        alert(`Please enter a user Name , Email and Password`);
    }

}



function checkEmail(mail) {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let found = users.find(user => user.mail === mail);
    if (found) {
    return true;
  } else {
    return false;
  }
}


