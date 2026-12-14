package com.tap;
import com.tap.dao.RestaurantDAO;
import com.tap.daoimpl.RestaurantDAOImpl;
import com.tap.model.Restaurant;
import java.util.List;


public class TestRestaurantDAO {
    public static void main(String[] args) {

        RestaurantDAO restaurantDAO = new RestaurantDAOImpl();

        List<Restaurant> restaurants = restaurantDAO.getAllRestaurants();
        System.out.println("Total restaurants: " + restaurants.size());

        if (restaurants.isEmpty()) {
            System.out.println("No restaurants found!");
        }

        for (Restaurant restaurant : restaurants) {
            System.out.println(restaurant);
        }

    }
}
