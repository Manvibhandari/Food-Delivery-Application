
package com.tap.dao;

import com.tap.model.User;
import java.util.List;

public interface UserDAO {

        // Add a new user
        int addUser(User user);

        // Get a user by ID
        User getUser(int id);

        // Get a user by email for login
        User getUserByEmail(String email);

        // Update existing user details
        void updateUser(User user);

        // Delete a user by ID
        void deleteUser(int id);

        // Get all users
        List<User> getAllUsers();
}
