package com.tap.daoimpl;
import com.tap.dao.RestaurantDAO;
import com.tap.model.Restaurant;
import com.tap.utility.DBConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;


public class RestaurantDAOImpl implements RestaurantDAO {
    @Override
    public void addRestaurant(Restaurant restaurant) {

        String query = "INSERT INTO restaurants " +
                "(ownerId, restaurantName, description, email, phone, address, city, state, pincode, cuisineType, openingTime, closingTime, restaurantImage, averageRating, isActive) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(query)) {

            ps.setInt(1, restaurant.getOwnerId());
            ps.setString(2, restaurant.getRestaurantName());
            ps.setString(3, restaurant.getDescription());
            ps.setString(4, restaurant.getEmail());
            ps.setString(5, restaurant.getPhone());
            ps.setString(6, restaurant.getAddress());
            ps.setString(7, restaurant.getCity());
            ps.setString(8, restaurant.getState());
            ps.setString(9, restaurant.getPincode());
            ps.setString(10, restaurant.getCuisineType());
            ps.setString(11, restaurant.getOpeningTime());
            ps.setString(12, restaurant.getClosingTime());
            ps.setString(13, restaurant.getRestaurantImage());
            ps.setDouble(14, restaurant.getAverageRating());
            ps.setBoolean(15, restaurant.isActive());

            ps.executeUpdate();

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public Restaurant getRestaurant(int id) {
        Restaurant restaurant = null;

        String query = "SELECT * FROM restaurants WHERE id = ?";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(query)) {

            ps.setInt(1, id);

            try (ResultSet rs = ps.executeQuery()) {

                if (rs.next()) {

                    restaurant = new Restaurant();

                    restaurant.setId(rs.getInt("id"));
                    restaurant.setOwnerId(rs.getInt("ownerId"));
                    restaurant.setRestaurantName(rs.getString("restaurantName"));
                    restaurant.setDescription(rs.getString("description"));
                    restaurant.setEmail(rs.getString("email"));
                    restaurant.setPhone(rs.getString("phone"));
                    restaurant.setAddress(rs.getString("address"));
                    restaurant.setCity(rs.getString("city"));
                    restaurant.setState(rs.getString("state"));
                    restaurant.setPincode(rs.getString("pincode"));
                    restaurant.setCuisineType(rs.getString("cuisineType"));
                    restaurant.setOpeningTime(rs.getString("openingTime"));
                    restaurant.setClosingTime(rs.getString("closingTime"));
                    restaurant.setRestaurantImage(rs.getString("restaurantImage"));
                    restaurant.setAverageRating(rs.getDouble("averageRating"));
                    restaurant.setActive(rs.getBoolean("isActive"));
                    restaurant.setCreatedAt(rs.getTimestamp("createdAt"));
                    restaurant.setUpdatedAt(rs.getTimestamp("updatedAt"));
                }
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }

        return restaurant;
    }

    @Override
    public void updateRestaurant(Restaurant restaurant) {
        String query = "UPDATE restaurants SET " +
                "ownerId = ?, restaurantName = ?, description = ?, email = ?, " +
                "phone = ?, address = ?, city = ?, state = ?, pincode = ?, " +
                "cuisineType = ?, openingTime = ?, closingTime = ?, " +
                "restaurantImage = ?, averageRating = ?, isActive = ? " +
                "WHERE id = ?";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(query)) {

            ps.setInt(1, restaurant.getOwnerId());
            ps.setString(2, restaurant.getRestaurantName());
            ps.setString(3, restaurant.getDescription());
            ps.setString(4, restaurant.getEmail());
            ps.setString(5, restaurant.getPhone());
            ps.setString(6, restaurant.getAddress());
            ps.setString(7, restaurant.getCity());
            ps.setString(8, restaurant.getState());
            ps.setString(9, restaurant.getPincode());
            ps.setString(10, restaurant.getCuisineType());
            ps.setString(11, restaurant.getOpeningTime());
            ps.setString(12, restaurant.getClosingTime());
            ps.setString(13, restaurant.getRestaurantImage());
            ps.setDouble(14, restaurant.getAverageRating());
            ps.setBoolean(15, restaurant.isActive());
            ps.setInt(16, restaurant.getId());

            ps.executeUpdate();

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public void deleteRestaurant(int id) {
        String query = "DELETE FROM restaurants WHERE id = ?";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(query)) {

            ps.setInt(1, id);

            ps.executeUpdate();

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public List<Restaurant> getAllRestaurants() {
        List<Restaurant> restaurants = new ArrayList<>();

        String query = "SELECT * FROM restaurants";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(query);
             ResultSet rs = ps.executeQuery()) {

            while (rs.next()) {

                Restaurant restaurant = new Restaurant();

                restaurant.setId(rs.getInt("id"));
                restaurant.setOwnerId(rs.getInt("ownerId"));
                restaurant.setRestaurantName(rs.getString("restaurantName"));
                restaurant.setDescription(rs.getString("description"));
                restaurant.setEmail(rs.getString("email"));
                restaurant.setPhone(rs.getString("phone"));
                restaurant.setAddress(rs.getString("address"));
                restaurant.setCity(rs.getString("city"));
                restaurant.setState(rs.getString("state"));
                restaurant.setPincode(rs.getString("pincode"));
                restaurant.setCuisineType(rs.getString("cuisineType"));
                restaurant.setOpeningTime(rs.getString("openingTime"));
                restaurant.setClosingTime(rs.getString("closingTime"));
                restaurant.setRestaurantImage(rs.getString("restaurantImage"));
                restaurant.setAverageRating(rs.getDouble("averageRating"));
                restaurant.setActive(rs.getBoolean("isActive"));
                restaurant.setCreatedAt(rs.getTimestamp("createdAt"));
                restaurant.setUpdatedAt(rs.getTimestamp("updatedAt"));

                restaurants.add(restaurant);
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }

        return restaurants;

    }
}
