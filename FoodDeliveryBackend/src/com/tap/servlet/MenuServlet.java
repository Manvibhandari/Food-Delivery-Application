package com.tap.servlet;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import com.google.gson.Gson;
import java.io.IOException;
import com.tap.dao.MenuDAO;
import com.tap.daoimpl.MenuDAOImpl;
import com.tap.model.Menu;
import java.util.List;

@WebServlet("/menu")
public class MenuServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
        String restaurantIdParam = request.getParameter("restaurantId");


        if (restaurantIdParam == null || restaurantIdParam.isBlank()) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Restaurant ID is required");
            return;
        }

        int restaurantId;

        try {
            restaurantId = Integer.parseInt(restaurantIdParam);
        } catch (NumberFormatException e) {
            response.sendError(
                    HttpServletResponse.SC_BAD_REQUEST,
                    "Restaurant ID must be a valid number"
            );
            return;
        }
        MenuDAO menuDAO = new MenuDAOImpl();
        List<Menu> menuList = menuDAO.getMenuByRestaurantId(restaurantId);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        Gson gson = new Gson();
        String json = gson.toJson(menuList);
        response.getWriter().write(json);
    }
}