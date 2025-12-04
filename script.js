const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
    // mobile menu visibility togle
    document.body.classList.toggle("show-mobile-menu");
});

// close menu with the close button is clicked
menuCloseButton.addEventListener("click", () => menuOpenButton.click());

