
var canvas = document.getElementById("canvas");
var ctx = canvas.getContext("2d");

var shape = document.getElementById("shape");
var color = document.getElementById("color");
var width = document.getElementById("width");

var drawing = false;
var erasing = false;

var startX, startY;

canvas.addEventListener("mousedown", function(e) {

    drawing = true;

    startX = e.offsetX;
    startY = e.offsetY;

    if (erasing == true) {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
    }

});

canvas.addEventListener("mousemove", function(e) {

    if (drawing == true && erasing == true) {

        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 20;
        ctx.lineCap = "round";

        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();

    }

});

canvas.addEventListener("mouseup", function(e) {

    if (drawing == true && erasing == false) {

        var endX = e.offsetX;
        var endY = e.offsetY;

        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = color.value;
        ctx.lineWidth = width.value;

        if (shape.value == "line") {

            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.stroke();

        }

        else if (shape.value == "rectangle") {

            ctx.strokeRect(
                startX,
                startY,
                endX - startX,
                endY - startY
            );

        }

        else if (shape.value == "circle") {

            var radius = Math.sqrt(
                Math.pow(endX - startX, 2) +
                Math.pow(endY - startY, 2)
            );

            ctx.beginPath();
            ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
            ctx.stroke();

        }

    }

    drawing = false;
    ctx.globalCompositeOperation = "source-over";

});

canvas.addEventListener("mouseleave", function() {
    drawing = false;
    ctx.globalCompositeOperation = "source-over";
});

document.getElementById("erase").onclick = function() {

    erasing = !erasing;

    if (erasing == true) {
        this.innerHTML = "Stop Erasing";
    }
    else {
        this.innerHTML = "Erase";
    }

};

document.getElementById("clear").onclick = function() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

};
