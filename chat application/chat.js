


function loadMessages() {

    fetch("http://localhost:8083/chatapplication04/ChatServlet")

    .then(res => res.text())

    .then(data => {

        document.getElementById("chat-box").innerHTML = data;

    });
}

setInterval(loadMessages, 2000);

function sendMessage(){

    let message =
    document.getElementById("message").value;

    fetch("http://localhost:8083/chatapplication04/ChatServlet",{

        method:"POST",

        headers:{
            "Content-Type":
            "application/x-www-form-urlencoded"
        },

        body:"message="+message
    })

    .then(response => response.text())

    .then(data => {

        let chatBox =
        document.getElementById("chat-box");

        chatBox.innerHTML += data;

        document.getElementById("message").value="";
    });
}