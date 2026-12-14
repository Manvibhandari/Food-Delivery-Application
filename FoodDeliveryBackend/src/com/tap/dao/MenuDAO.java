package com.tap.dao;

import com.tap.model.Menu;
import java.util.List;

public interface MenuDAO {

    List<Menu> getMenuByRestaurantId(int restaurantId);

}