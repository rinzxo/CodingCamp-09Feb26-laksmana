
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');


hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});


function replaceName() {
    let name = prompt("Halo, siapakah nama Anda?", "");
    
   
    if (name == "" || name == null) {
        document.getElementById("welcome-title").innerText = "Hi Guest, Welcome to Website";
    } else {
        document.getElementById("welcome-title").innerText = `Hi ${name}, Welcome to Website`;
    }
}


replaceName();



const messageForm = document.getElementById("message-form");

messageForm.addEventListener("submit", function (event) {
   
    event.preventDefault();

  
    const nameInput = document.getElementById("input-name").value;
    const birthDateInput = document.getElementById("input-birthdate").value;
    const genderInput = document.querySelector('input[name="gender"]:checked');
    const messageInput = document.querySelector('textarea').value;

    
    if (nameInput == "" || birthDateInput == "" || !genderInput || messageInput == "") {
        alert("Mohon lengkapi semua data pada form!");
        return false;
    }

   
    const now = new Date();
    const fullDate = now.toLocaleString();

   
    document.getElementById("current-time").innerText = fullDate;
    document.getElementById("res-name").innerText = nameInput;
    document.getElementById("res-birthdate").innerText = birthDateInput;
    document.getElementById("res-gender").innerText = genderInput.value;
    document.getElementById("res-message").innerText = messageInput;

    messageForm.reset();
});