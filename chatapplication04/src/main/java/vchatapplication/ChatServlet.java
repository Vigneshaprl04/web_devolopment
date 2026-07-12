package vchatapplication;

import java.io.IOException;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/ChatServlet")

public class ChatServlet extends HttpServlet {

    // Store all messages
    private static String allMessages = "";

    protected void doGet(HttpServletRequest request,
                         HttpServletResponse response)
                         throws ServletException, IOException {

        response.setHeader(
            "Access-Control-Allow-Origin",
            "*"
        );

        response.setContentType("text/html");

        // Send all messages
        response.getWriter().println(allMessages);
    }

    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
                          throws ServletException, IOException {

        response.setHeader(
            "Access-Control-Allow-Origin",
            "*"
        );

        response.setContentType("text/html");

        String msg = request.getParameter("message");

        // Add new message
        allMessages +=
        "<div class='message'>" + msg + "</div>";

        response.getWriter().println(allMessages);
    }
}