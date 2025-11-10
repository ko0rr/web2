function drawResultGraph(resultData) {
    const canvas = document.getElementById("graph");
    if (!canvas) {
        console.error('Canvas element not found');
        return;
    }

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

    const maxValue = Math.max(5, resultData.r);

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
    const R = resultData.r * scale;

// круг
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, R, Math.PI, 3 * Math.PI / 2, false);
    ctx.closePath();
    ctx.fill();

// прямоугольник
    ctx.fillRect(centerX - R / 2, centerY, R / 2, R);

// треугольник
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + R / 2, centerY);
    ctx.lineTo(centerX, centerY - R);
    ctx.closePath();

    ctx.fill();


    // Отрисовка точки результата
    const pointX = centerX + parseFloat(resultData.x) * scale;
    const pointY = centerY - parseFloat(resultData.y) * scale;

    if (pointX >= 0 && pointX <= canvas.width && pointY >= 0 && pointY <= canvas.height) {
        ctx.beginPath();
        ctx.arc(pointX, pointY, 2.5, 0, 2 * Math.PI);
        ctx.fillStyle = resultData.hit ? "#27ae60" : "#e74c3c";
        ctx.fill();
        ctx.strokeStyle = resultData.hit ? "#229954" : "#c0392b";
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    ctx.fillStyle = "#2c3e50";
    ctx.font = "14px Arial";
    ctx.fillText("X", canvas.width - 10, centerY - 10);
    ctx.fillText("Y", centerX + 10, 15);
}

// автоматический вызов при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    if (window.resultData) {
        drawResultGraph(window.resultData);
    } else {
        console.log('No result data available');
    }
});