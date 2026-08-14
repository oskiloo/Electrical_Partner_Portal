

function toggleLoginMenu() {

    const menu = document.getElementById("loginMenu");

    menu.classList.toggle("show");

}

function customerLogin() {

    const message = document.getElementById("customerMessage");

    message.style.display = "block";

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}