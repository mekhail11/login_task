const currentUserEmail = localStorage.getItem("currentUser");

if (!currentUserEmail) {
    window.location.href = "index.html";
}

const users = JSON.parse(localStorage.getItem("users")) || [];

const currentUser = users.find(user => user.mail === currentUserEmail);

if (currentUser) {

    document.getElementById("welcomeText").innerHTML = `Welcome, ${currentUser.userName}`;

}

const logoutBtn = document.getElementById("logout");
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
});