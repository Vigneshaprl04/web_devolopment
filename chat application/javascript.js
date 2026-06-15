const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const phone =
    document.getElementById("phone").value.trim();

    const password =
    document.getElementById("password").value.trim();

    const message =
    document.getElementById("message");

    if(phone === "" || password === "") {

        message.style.color = "red";

        message.innerHTML =
        "Please fill all fields";

    } 
    else {

        message.style.color = "#25d366";

        message.innerHTML =
        "Login Successful";

        // Save username
        localStorage.setItem(
            "username",
            phone
        );

        // Open chat page
        window.location.href =
        "chat.html";
    }

});