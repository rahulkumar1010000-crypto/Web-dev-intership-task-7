const themeButton = document.getElementById('theme-toggle');
const statusText = document.querySelector('.status-message');
const body = document.body;

themeButton.addEventListener('click', () => {
    
    // 3. Toggle classes using JavaScript [cite: 90]
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        themeButton.textContent = "Switch to Light Mode";
        statusText.textContent = "Status: Dark Mode is Active!";
        statusText.style.color = "#ff9900"; // Dynamic style change
    } else {
        themeButton.textContent = "Switch to Dark Mode";
        statusText.textContent = "Status: Light Mode is Active!";
        statusText.style.color = "#333"; // Reset style
    }
    
    console.log("Button clicked! Current theme class:", body.classList.toString());
});
