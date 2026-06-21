// Wait for the DOM content to be fully loaded before running script logic
document.addEventListener('DOMContentLoaded', () => {
    // Select color-box and change-color-btn elements from the DOM
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');
    const colorValueDisplay = document.getElementById('color-value');

    /**
     * Generates a random hexadecimal color code.
     * @returns {string} The generated hex color (e.g. "#A3F40E")
     */
    function getRandomColor() {
        const hexChars = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += hexChars[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // Attach click event listener to the button
    changeColorBtn.addEventListener('click', () => {
        // Generate a new random color
        const randomColor = getRandomColor();
        
        // Update the background color of the color box
        colorBox.style.backgroundColor = randomColor;
        
        // Update the color code display text and style it
        colorValueDisplay.textContent = randomColor;
        colorValueDisplay.style.color = randomColor;
        
        // Dynamic feedback: Add a small scale effect to the box on click
        colorBox.style.transform = 'scale(0.95)';
        setTimeout(() => {
            colorBox.style.transform = '';
        }, 150);
    });
});
