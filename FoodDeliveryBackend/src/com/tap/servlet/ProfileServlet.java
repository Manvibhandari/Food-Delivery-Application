
package com.tap.servlet;

import com.tap.dao.UserDAO;
import com.tap.daoimpl.UserDAOImpl;
import com.tap.model.User;
import com.google.gson.Gson;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;
import java.util.LinkedHashMap;
import java.util.Map;

@WebServlet("/profile")
public class ProfileServlet extends HttpServlet {

    // CORS configuration
    private void setCorsHeaders(HttpServletResponse response) {

        response.setHeader(
                "Access-Control-Allow-Origin",
                "http://localhost:5173"
        );

        response.setHeader(
                "Access-Control-Allow-Methods",
                "GET, OPTIONS"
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

    // Fetch logged-in user's profile
    @Override
    protected void doGet(
            HttpServletRequest request,
            HttpServletResponse response)
            throws ServletException, IOException {

        setCorsHeaders(response);

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        // Get existing session without creating a new one
        HttpSession session = request.getSession(false);

        if (session == null || session.getAttribute("userId") == null) {

            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);

            response.getWriter().write(
                    "{\"message\":\"Please login first.\"}"
            );

            return;
        }

        try {

            Object sessionUserId = session.getAttribute("userId");

            int userId = ((Number) sessionUserId).intValue();

            UserDAO userDAO = new UserDAOImpl();

            User user = userDAO.getUser(userId);

            if (user == null) {

                response.setStatus(HttpServletResponse.SC_NOT_FOUND);

                response.getWriter().write(
                        "{\"message\":\"User not found.\"}"
                );

                return;
            }

            // Prepare profile information
            Map<String, Object> profile = new LinkedHashMap<>();

            profile.put("id", user.getId());
            profile.put("name", user.getName());
            profile.put("email", user.getEmail());
            profile.put("phone", user.getPhone());
            profile.put("address", user.getAddress());
            profile.put("role", user.getRole());
            profile.put("profileImage", user.getProfileImage());

            Gson gson = new Gson();

            response.setStatus(HttpServletResponse.SC_OK);

            response.getWriter().write(
                    gson.toJson(profile)
            );

        } catch (Exception e) {

            e.printStackTrace();

            response.setStatus(
                    HttpServletResponse.SC_INTERNAL_SERVER_ERROR
            );

            response.getWriter().write(
                    "{\"message\":\"Unable to fetch profile.\"}"
            );
        }
    }
}
