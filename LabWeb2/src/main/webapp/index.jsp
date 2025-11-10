<%@ page import="server.AreaCheckerResponse" %>
<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Веб лаб2</title>
    <link rel="icon" sizes="48x48" type="image/png" href="/images/leaves.png"/>
    <link href="styles/index-style.css" rel="stylesheet" type="text/css"/>

</head>
<body>
<div class="header">
    <h1>Корепина Ксения 466273 P3208</h1>
</div>

<div class="main-container">
    <div class="form-section">
        <form name="coordsForm" method="post" action="lab" onsubmit="return validateForm()">
            <label>Координата X:
                <select name="x">
                    <option value="-3">-3</option>
                    <option value="-2">-2</option>
                    <option value="-1">-1</option>
                    <option value="0">0</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                </select>
            </label>

            <label for="y">Координата Y:</label>
            <input type="text" id="y" name="y" placeholder="Введите число от -3 до 3. Границы не включены" required maxlength="5">
            <div class="error" id="yError"></div>

            <div class="r-container">
                <span class="r-label">Радиус R:</span>
                <div id="r-options" onchange="drawGraph()">
                    <label><input type="radio" name="r" value="1"> 1</label>
                    <label><input type="radio" name="r" value="2"> 2</label>
                    <label><input type="radio" name="r" value="3"> 3</label>
                    <label><input type="radio" name="r" value="4"> 4</label>
                    <label><input type="radio" name="r" value="5"> 5</label>
                </div>
            </div>

            <button type="submit">Проверить</button>
        </form>
    </div>

    <div class="graph-section">
        <div class="graph-title">График области</div>
        <canvas id="graph" width="400" height="400" onclick="handleCanvasClick(event)"></canvas>
    </div>
</div>

<div class="results">
    <h3>История</h3>
    <%
        java.util.List<AreaCheckerResponse> history =
                (java.util.List<AreaCheckerResponse>) session.getAttribute("history");
        if (history != null && !history.isEmpty()) {
    %>
    <table>
        <tr>
            <th>X</th><th>Y</th><th>R</th><th>Попадание</th><th>Дата</th>
        </tr>
        <% for (AreaCheckerResponse res : history) { %>
        <tr>
            <td><%= res.getX() %></td>
            <td><%= res.getY() %></td>
            <td><%= res.getR() %></td>
            <td><%= res.isHit() ? "Попал" : "Не попал" %></td>
            <td><%= res.getDate()%></td>
        </tr>
        <% } %>
    </table>
    <% } else { %>
    <p>Пока нет результатов.</p>
    <% } %>
</div>

<script src="js/drawGraph.js"></script>
<script src="js/handleCanvasClick.js"></script>
<script src="js/validateForm.js"></script>
</body>
</html>