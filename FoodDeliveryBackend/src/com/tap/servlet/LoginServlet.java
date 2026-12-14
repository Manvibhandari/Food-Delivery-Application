
package com.tap.servlet;

import com.tap.dao.UserDAO;
import com.tap.daoimpl.UserDAOImpl;
import com.tap.model.User;
import org.mindrot.jbcrypt.BCrypt;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;

@WebServlet("/login")
public class LoginServlet extends HttpServlet {

    // CORS configuration
    private void setCorsHeaders(HttpServletResponse response) {

        response.setHeader("Access-Control-Allow-Origin",
                "http://localhost:5173");

        response.setHeader(
                "Access-Control-Allow-Methods",
                "POST, OPTIONS"
        );

        response.setHeader(
                "Access-Control-Allow-Headers",
                "Content-Type"
        );

        response.setHeader(
                "Access-Control-Allow-Credentials",
                "true"
        );

        response.setHeader("Vary", "Origin");
    }

    // Handle preflight requests
    @Override
    protected void doOptions(
            HttpServletRequest request,
            HttpServletResponse response) {

        setCorsHeaders(response);
        response.setStatus(HttpServletResponse.SC_OK);
    }

    // Handle login requests
    @Override
    protected void doPost(
            HttpServletRequest request,
            HttpServletResponse response)
            throws ServletException, IOException {

        setCorsHeaders(response);

        response.setContentType("text/plain");
        response.setCharacterEncoding("UTF-8");

        String email = request.getParameter("email");
        String password = request.getParameter("password");

        if (email == null || email.trim().isEmpty()
                || password == null || password.isEmpty()) {

            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write("Email and password are required.");
            return;
        }

        try {

            UserDAO userDAO = new UserDAOImpl();

            User user = userDAO.getUserByEmail(email.trim());

            if (user != null &&
                    BCrypt.checkpw(password, user.getPassword())) {

                // Create the user session
                HttpSession session = request.getSession(true);

                session.setAttribute("userId", user.getId());
                session.setAttribute("userName", user.getName());
                session.setAttribute("userEmail", user.getEmail());

                response.setStatus(HttpServletResponse.SC_OK);
                response.getWriter().write("Login successful!");

            } else {

                response.setStatus(
                        HttpServletResponse.SC_UNAUTHORIZED
                );

                response.getWriter().write(
                        "Invalid email or password."
                );
            }

        } catch (Exception e) {

            e.printStackTrace();

            response.setStatus(
                    HttpServletResponse.SC_INTERNAL_SERVER_ERROR
            );

            response.getWriter().write(
                    "Something went wrong during login."
            );
        }
    }
}
