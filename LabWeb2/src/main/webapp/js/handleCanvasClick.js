function handleCanvasClick(event) {
    const r = document.forms["coordsForm"]["r"].value;
    if (!r) {
        alert("Сначала выберите радиус R");
        return;
    }
    const canvas = document.getElementById("graph");
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scale = 40;

    let realX = (x - centerX) / scale;
    let realY = -(y - centerY) / scale;

    const R = parseFloat(r);

    realX = Math.max(-R, Math.min(R, realX));
    if (realY <= -R) realY = -R + 0.01;
    if (realY >= R) realY = R - 0.01;

    const form = document.forms["coordsForm"];
    form["x"].value = realX.toFixed(2);
    form["y"].value = realY.toFixed(2);

    // определение источника ввода
    let sourceField = document.getElementById("dataSource");
    if (!sourceField) {
        sourceField = document.createElement("input");
        sourceField.type = "hidden";
        sourceField.id = "dataSource";
        sourceField.name = "dataSource";
        form.appendChild(sourceField);
    }
    sourceField.value = "graph";

    drawGraph(realX, realY);

    // автоматическая отправка данных сразу после нажатия на область графика
    if (validateForm()) {
        form.submit();
    }
}