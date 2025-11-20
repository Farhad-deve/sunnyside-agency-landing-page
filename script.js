const Menu = document.getElementById("menu");
const MenuIcon = document.getElementById("menu-icon");

MenuIcon.onclick = () => {
    Menu.classList.toggle("open");
};

window.onscroll = () => {
    Menu.classList.remove("open");
};
