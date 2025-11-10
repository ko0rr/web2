package server;

import jakarta.servlet.http.HttpSession;
import java.util.ArrayList;
import java.util.List;

public class History {
    public static List<AreaCheckerResponse> getSessionHistory(HttpSession session) {
        List<AreaCheckerResponse> history = (List<AreaCheckerResponse>) session.getAttribute("history");
        if (history == null) {
            history = new ArrayList<>();
            session.setAttribute("history", history);
        }
        return history;
    }
}