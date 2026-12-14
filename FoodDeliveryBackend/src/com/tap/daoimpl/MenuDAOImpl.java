package com.tap.daoimpl;

import com.tap.dao.MenuDAO;
import com.tap.model.Menu;
import com.tap.utility.DBConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;

import java.util.List;

public class MenuDAOImpl implements MenuDAO {

    @Override
    public List<Menu> getMenuByRestaurantId(int restaurantId) {
        List<Menu> menuList = new ArrayList<>();

        String query = "SELECT * FROM menu WHERE restaurantId = ?";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement pstmt = con.prepareStatement(query)) {

            pstmt.setInt(1, restaurantId);

            ResultSet rs = pstmt.executeQuery();

            while (rs.next()) {

                Menu menu = new Menu();

                menu.setId(rs.getInt("id"));
                menu.setRestaurantId(rs.getInt("restaurantId"));
                menu.setItemName(rs.getString("itemName"));
                menu.setDescription(rs.getString("description"));
                menu.setCategory(rs.getString("category"));
                menu.setFoodType(rs.getString("foodType"));
                menu.setPrice(rs.getDouble("price"));
                menu.setItemImage(rs.getString("itemImage"));
                menu.setPreparationTime(rs.getInt("preparationTime"));
                menu.setAvailable(rs.getBoolean("isAvailable"));
                menu.setPopular(rs.getBoolean("isPopular"));
                menu.setCreatedAt(rs.getTimestamp("createdAt"));
                menu.setUpdatedAt(rs.getTimestamp("updatedAt"));

                menuList.add(menu);
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }

        return menuList;
    }
}