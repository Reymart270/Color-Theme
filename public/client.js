const socket = io();

const lightBtn = document.getElementById("light");
const darkBtn = document.getElementById("dark");
const randomBtn = document.getElementById("random");

lightBtn.addEventListener("click", () => {
    socket.emit("changeColor", "light");
});

darkBtn.addEventListener("click", () => {
    socket.emit("changeColor", "dark");
});

randomBtn.addEventListener("click", () => {
    socket.emit("changeColor", "random");
});

socket.on("updateBackground", (color) => {
    document.body.style.backgroundColor = color;
});