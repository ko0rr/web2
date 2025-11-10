package server;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.io.IOException;
import java.util.List;

@WebServlet("/areaCheck")
public class AreaCheckServlet extends HttpServlet {
    private static final Logger logger = LogManager.getLogger(AreaCheckServlet.class);

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        try {
            String xStr = req.getParameter("x");
            String yStr = req.getParameter("y");
            String rStr = req.getParameter("r");

            logger.info("AreaCheckServlet: обработка x=" + xStr + ", y=" + yStr + ", r=" + rStr);

            int x = Integer.parseInt(xStr);
            double y = Double.parseDouble(yStr);
            int r = Integer.parseInt(rStr);

            boolean hit = checkHit(x, y, r);

            AreaCheckerResponse result = new AreaCheckerResponse();
            result.setX(x);
            result.setY(y);
            result.setR(r);
            result.setHit(hit);

            logger.info("Результат: попадание = " + hit);

            HttpSession session = req.getSession();
            List<AreaCheckerResponse> history = History.getSessionHistory(session);
            history.add(result);
            session.setAttribute("history", history);

            req.setAttribute("result", result);
            req.setAttribute("history", history);

            req.getRequestDispatcher("/result.jsp").forward(req, resp);

        } catch (NumberFormatException e) {
            logger.error("Ошибка парсинга чисел: " + e.getMessage());
            req.setAttribute("error", "Неверный формат чисел");
            req.getRequestDispatcher("/index.jsp").forward(req, resp);
        } catch (Exception e) {
            logger.error("Ошибка в AreaCheckServlet: " + e.getMessage(), e);
            req.setAttribute("error", "Внутренняя ошибка сервера");
            req.getRequestDispatcher("/index.jsp").forward(req, resp);
        }
    }

    private boolean checkHit(int x, double y, int r) {
        //прямоугольник
        if (x <= 0 && y >= 0 && x >= -r/2.0 && y <= r) {
            return true;
        }
        //окружность
        if (x >= 0 && y >= 0 && y <= (-2.0 * x + r)) {
            return true;
        }
        //треугольник
        if (x <= 0 && y <= 0 && (x*x + y*y <= r*r)) {
            return true;
        }

        return false;
    }


}