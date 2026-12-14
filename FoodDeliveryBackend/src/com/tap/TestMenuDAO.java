package com.tap;

import com.tap.dao.MenuDAO;
import com.tap.daoimpl.MenuDAOImpl;
import com.tap.model.Menu;

import java.util.List;

public class TestMenuDAO {

    public static void main(String[] args) {

        MenuDAO menuDAO = new MenuDAOImpl();

        List<Menu> menuList = menuDAO.getMenuByRestaurantId(1);

        System.out.println("Total menu items: " + menuList.size());

        for (Menu menu : menuList) {
            System.out.println(menu);
        }
    }
}