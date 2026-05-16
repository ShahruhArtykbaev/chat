const socket = io();

let userName = "";

function login(){

    const nameInput = document.getElementById("name");

    userName = nameInput.value.trim();

    if(userName === ""){

        alert("Введите имя");

        return;
    }

    document.getElementById("login").classList.add("hidden");

    document.getElementById("chat").classList.remove("hidden");

    document.getElementById("userName").innerText = userName;
}

function sendMessage(){

    const messageInput = document.getElementById("message");

    const text = messageInput.value.trim();

    if(text === ""){
        return;
    }

    socket.emit("sendMessage", {

        name: userName,
        text: text

    });

    messageInput.value = "";
}

socket.on("receiveMessage", (data) => {

    const messages = document.getElementById("messages");

    const div = document.createElement("div");

    div.classList.add("message");

    div.innerHTML = `
        <b>${data.name}</b><br>
        ${data.text}
    `;

    messages.appendChild(div);

    messages.scrollTop = messages.scrollHeight;
});

function addEmoji(emoji){

    const input = document.getElementById("message");

    input.value += emoji;

    input.focus();
}

document
.getElementById("message")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        sendMessage();
    }

});