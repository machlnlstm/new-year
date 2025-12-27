const snowContainer = document.getElementById("snow");
const snowCount = 80;

for (let i = 0; i < snowCount; i++) {
    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";
    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.animationDuration = 8 + Math.random() * 10 + "s";
    snowflake.style.fontSize = 0.8 + Math.random() * 1.5 + "em";
    snowflake.style.opacity = Math.random();

    snowContainer.appendChild(snowflake);
}