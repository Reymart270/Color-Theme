// server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let currentColor = "#ffffff";

io.on("connection", (socket) => {
    console.log("A user connected");

    socket.emit("updateBackground", currentColor);

    socket.on("changeColor", (mode) => {
        if (mode === "light") {
            currentColor = "#ffffff";
        } else if (mode === "dark") {
            currentColor = "#1a1a1a";
        } else if (mode === "random") {
            const rgb = [
                "a",
                "b",
                "c",
                "d",
                "e",
                "f",
                "0",
                "1",
                "2",
                "3",
                "4",
                "5",
                "6",
                "7",
                "8",
                "9",
            ];
            currentColor = "#";
            for (let i = 0; i < 6; i++) {
                let x = Math.floor(Math.random() * 16);
                currentColor += rgb[x];
            }
        }

        io.emit("updateBackground", currentColor);
    });

    socket.on("disconnect", () => {
        console.log("A user disconnected");
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});