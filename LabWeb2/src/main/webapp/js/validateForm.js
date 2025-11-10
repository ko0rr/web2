function validateForm() {
    const form = document.forms["coordsForm"];
    const x = form["x"].value;
    const y = form["y"].value;
    const r = form["r"].value;
    const dataSource = document.getElementById("dataSource") ? document.getElementById("dataSource").value : "manual";

    // валидация R
    if (![1,2,3,4,5].includes(parseInt(r))) {
        alert("R должен быть целым числом от 1 до 5");
        return false;
    }

    const R = parseFloat(r);

    // Разная валидация для разных источников данных
    if (dataSource === "graph") {
        // валидация для координат с графика
        const xNum = parseFloat(x);
        const yNum = parseFloat(y);

        if (isNaN(xNum) || xNum < -R || xNum > R) {
            alert(`При R=${R} координата X должна быть в диапазоне от -${R} до ${R}`);
            return false;
        }

        if (isNaN(yNum) || yNum <= -R || yNum >= R) {
            alert(`При R=${R} координата Y должна быть в диапазоне от -${R} до ${R} (границы не включены)`);
            return false;
        }
    } else {
        // валидация для ручного ввода
        if (![-3,-2,-1,0,1,2,3,4,5].includes(parseInt(x))) {
            alert("X должен быть целым числом от -3 до 5");
            return false;
        }
        if (y === "" || isNaN(y) || y <= -5 || y >= 3) {
            alert("Y должен быть числом от -3 до 3, исключая границы");
            return false;
        }
    }

    return true;
}