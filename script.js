
// Display the current year automatically in the footer
const currentYear = new Date().getFullYear();

const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent = `© ${currentYear} MMU CT Students. All Rights Reserved.`;
}
