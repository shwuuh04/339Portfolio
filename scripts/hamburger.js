/* toggling the hamburger icon open or closed */

function hamburgerToggle(button) {
  const navigationId = button.getAttribute("aria-controls");
  const navigation = document.getElementById(navigationId);

  if (!navigation) {
    throw new Error(`Navigation "${navigationId}" was not found.`);
  }

  const isOpen = navigation.classList.toggle("is-open");

  button.setAttribute("aria-expanded", isOpen ? "true" : "false");
}