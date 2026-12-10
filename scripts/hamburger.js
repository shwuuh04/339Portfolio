/* toggling the hamburger icon open or closed */

function hamburgerToggle() {
  const navigation = document.querySelector("#mainNavigation");
  const button = document.querySelector(".icon");
  const isOpen = navigation.classList.toggle("is-open");

  button.setAttribute("aria-expanded", isOpen ? "true" : "false");
}