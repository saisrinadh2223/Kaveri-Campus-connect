function signup() {
    let user = document.getElementById("signupUser").value;
    let pass = document.getElementById("signupPass").value;

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    alert("Account Created!");
    window.location.href = "login.html";
}
function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");

    if (user === storedUser && pass === storedPass) {
        alert("Login Successful");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Credentials");
    }
}