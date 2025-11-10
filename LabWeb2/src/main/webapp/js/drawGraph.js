function drawGraph(clickedX = null, clickedY = null) {
    const canvas = document.getElementById("graph");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scale = 40;

    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(canvas.width, centerY);
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, canvas.height);
    ctx.strokeStyle = "#2c3e50";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#2c3e50";
    ctx.font = "12px Arial";

    const r = document.forms["coordsForm"]["r"].value;
    const maxValue = r ? Math.max(5, parseInt(r)) : 5;

    for (let i = -maxValue; i <= maxValue; i++) {
        if (i === 0) continue;

        const xPos = centerX + i * scale;
        ctx.beginPath();
        ctx.moveTo(xPos, centerY - 5);
        ctx.lineTo(xPos, centerY + 5);
        ctx.stroke();
        ctx.fillText(i.toString(), xPos - 5, centerY + 15);

        const yPos = centerY - i * scale;
        ctx.beginPath();
        ctx.moveTo(centerX - 5, yPos);
        ctx.lineTo(centerX + 5, yPos);
        ctx.stroke();
        ctx.fillText(i.toString(), centerX + 8, yPos + 4);
    }

    ctx.fillStyle = "rgba(52,152,219,0.4)";
    if (r) {
        const R = r * scale;

        // круг
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, R, Math.PI, 3 * Math.PI/2, false);
        ctx.closePath();
        ctx.fill();

        // прямоугольник
        ctx.fillRect(centerX - R/2, centerY - R, R/2, R);

        // треугольник
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + R/2, centerY);
        ctx.lineTo(centerX, centerY - R);
        ctx.closePath();
        ctx.fill();
    }

    // отрисовка точки
    if (clickedX !== null && clickedY !== null && r) {
        const pointX = centerX + parseFloat(clickedX) * scale;
        const pointY = centerY - parseFloat(clickedY) * scale;

        if (pointX >= 0 && pointX <= canvas.width && pointY >= 0 && pointY <= canvas.height) {
            ctx.beginPath();
            ctx.arc(pointX, pointY, 4, 0, 2 * Math.PI);
            ctx.fillStyle = "#e74c3c";
            ctx.fill();
            ctx.strokeStyle = "#c0392b";
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    }
}
