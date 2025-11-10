package server;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import java.io.IOException;

@WebServlet("/lab")
public class ControllerServlet extends HttpServlet {
    private static final Logger logger = LogManager.getLogger(ControllerServlet.class);

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        String path = req.getServletPath();
        logger.info("Запрашиваемый путь: " + path);

        String x = req.getParameter("x");
        String y = req.getParameter("y");
        String r = req.getParameter("r");

        logger.info("Передаваемые параметры: x=" + x + ", y=" + y + ", r=" + r);

        if (x == null || y == null || r == null || x.isBlank() || y.isBlank() || r.isBlank()) {
            logger.warn("Пустые параметры - возврат на index.jsp");
            req.getRequestDispatcher("/index.jsp").forward(req, resp);
        } else {

            logger.info("Перенаправление на AreaCheckServlet");
            req.getRequestDispatcher("/areaCheck").forward(req, resp);
        }
    }
}