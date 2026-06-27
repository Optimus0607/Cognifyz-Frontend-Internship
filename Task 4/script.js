const button = document.getElementById("colorButton");

button.addEventListener("click", function () {
    const colors = [
        "#ffcccc",
        "#ccffcc",
        "#ccccff",
        "#ffffcc",
        "#ffd9b3",
        "#e6ccff"
    ];

    const randomColor =
        colors[Math.floor(Math.random() * colors.length)];

    document.body.style.backgroundColor = randomColor;
});