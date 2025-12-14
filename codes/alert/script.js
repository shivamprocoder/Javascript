alert(HELLO);
var password = "123456@$#";
function checkPassword() {
    var userPass = document.getElementById("pass").value;
    if (userPass !== password) {
        alert("Error! Please enter your valid password");
    } else {
        alert("Login successful");
    }
}
