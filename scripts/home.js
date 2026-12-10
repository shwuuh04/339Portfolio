// this script is used to collapse the navigation into a Back to Top button when the user scrolls down the page

const navigation = document.querySelector('#homeContainer nav');
const backToTop = navigation.querySelector('.backToTop');

function updateNavigation() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const collapsed = scrollableHeight > 0 && window.scrollY >= scrollableHeight * 0.1;
    const wasCollapsed = navigation.classList.contains('is-collapsed');
    const focusedLink = document.activeElement;

    navigation.classList.toggle('is-collapsed', collapsed);

    if (collapsed && !wasCollapsed && navigation.contains(focusedLink)) {
        backToTop.focus({ preventScroll: true });
    } else if (!collapsed && wasCollapsed && focusedLink === backToTop) {
        navigation.querySelector('#home').focus({ preventScroll: true });
    }
}

// scroll to top
backToTop.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);
window.addEventListener('pageshow', updateNavigation);
updateNavigation();

