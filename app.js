'use strict';
const statusElement = document.getElementById('status');
function displaySafely(input, output) {

    if (/[<>]/.test(input.value)) {
        output.textContent = 'HTML input rejected';
        statusElement.textContent = 'HTML input rejected. Enter plain text without < or > characters.';
        statusElement.className = 'warning';
        console.warn('[Secured XSS Lab] HTML input rejected: angle brackets are not allowed.');
        return;
    }
    output.textContent = input.value;
    statusElement.textContent = 'Plain text accepted and displayed safely.';
    statusElement.className = 'success';
    console.info('[Secured XSS Lab] Plain text accepted and displayed safely.');
}
document.getElementById('reflectedForm').addEventListener('submit', event => {
    event.preventDefault();
    displaySafely(document.getElementById('reflectedInput'), document.getElementById('reflectedOutput'));
});
document.getElementById('domButton').addEventListener('click', () => {
    displaySafely(document.getElementById('domInput'), document.getElementById('domOutput'));
});