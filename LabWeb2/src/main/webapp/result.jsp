<%@ page import="server.AreaCheckerResponse" %>
<%@ page contentType="text/html; charset=UTF-8"%>

<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Результаты</title>
    <link rel="icon" sizes="48x48" type="image/png" href="/images/leaves.png"/>
    <link href="styles/result-style.css" rel="stylesheet" type="text/css"/>

</head>
<body>
<div class="header">
    <h1>Корепина Ксения 466273 P3208</h1>
</div>

<main>
    <h2>Результат текущей проверки</h2>
    <%
        AreaCheckerResponse result = (AreaCheckerResponse) request.getAttribute("result");
        if (result != null) {
    %>
    <table>
        <tr><th>X</th><th>Y</th><th>R</th><th>Результат</th><th>Дата</th></tr>
        <tr>
            <td><%= result.getX() %></td>
            <td><%= result.getY() %></td>
            <td><%= result.getR() %></td>
            <td class="<%= result.isHit() ? "hit-yes" : "hit-no" %>">
                <%= result.isHit() ? "Попал" : "Не попал" %>
            </td>
            <td><%= result.getDate()%></td>
        </tr>
    </table>

    <div class="graph-container">
        <h3>График результата</h3>
        <canvas id="graph" width="400" height="400"></canvas>
    </div>

    <!-- Передаем данные в глобальную переменную -->
    <script>
        window.resultData = {
            x: <%= result.getX() %>,
            y: <%= result.getY() %>,
            r: <%= result.getR() %>,
            hit: <%= result.isHit() %>
        };
    </script>
    <% } %>

    <h3>История проверок</h3>
    <%
        java.util.List<AreaCheckerResponse> history =
                (java.util.List<AreaCheckerResponse>) request.getAttribute("history");
        if (history != null && !history.isEmpty()) {
    %>
    <table class="history-table">
        <tr><th>X</th><th>Y</th><th>R</th><th>Попадание</th><th>Дата</th></tr>
        <% for (AreaCheckerResponse res : history) { %>
        <tr>
            <td><%= res.getX() %></td>
            <td><%= res.getY() %></td>
            <td><%= res.getR() %></td>
            <td class="<%= res.isHit() ? "hit-yes" : "hit-no" %>">
                <%= res.isHit() ? "Попал" : "Не попал" %>
            </td>
            <td><%= res.getDate()%></td>
        </tr>
        <% } %>
    </table>
    <% } else { %>
    <p>Пока нет результатов.</p>
    <% } %>

    <div class="back-container">
        <a href="index.jsp">Назад к проверке</a>
    </div>
</main>

<!-- Подключаем отдельный файл для графика результатов -->
<script src="js/drawResultGraph.js"></script>
</body>
</html>