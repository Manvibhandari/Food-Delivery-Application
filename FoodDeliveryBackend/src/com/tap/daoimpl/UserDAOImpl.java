package com.tap.daoimpl;

import com.tap.dao.UserDAO;
import com.tap.model.User;
import com.tap.utility.DBConnection;
import org.mindrot.jbcrypt.BCrypt;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

public class UserDAOImpl implements UserDAO {

    @Override
    public int addUser(User user) {

        String query = "INSERT INTO users (name, email, password, phone, role, createdDate, isActive) "
                + "VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, ?)";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement pstmt = con.prepareStatement(query)) {

            pstmt.setString(1, user.getName());
            pstmt.setString(2, user.getEmail());
            String hashedPassword = BCrypt.hashpw(
                    user.getPassword(),
                    BCrypt.gensalt()
            );
            pstmt.setString(3, hashedPassword);
            pstmt.setString(4, user.getPhone());
            pstmt.setString(5, "customer");
            pstmt.setBoolean(6, true);

            return pstmt.executeUpdate();

        } catch (SQLException e) {
            e.printStackTrace();
        }

        return 0;
    }


    @Override
    public User getUser(int id) {

        String query = "SELECT * FROM users WHERE id = ?";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement pstmt = con.prepareStatement(query)) {

            pstmt.setInt(1, id);

            try (ResultSet rs = pstmt.executeQuery()) {

                if (rs.next()) {

                    User user = new User();

                    user.setId(rs.getInt("id"));
                    user.setName(rs.getString("name"));
                    user.setEmail(rs.getString("email"));
                    user.setPassword(rs.getString("password"));
                    user.setPhone(rs.getString("phone"));
                    user.setAddress(rs.getString("address"));
                    user.setRole(rs.getString("role"));
                    user.setCreatedDate(rs.getTimestamp("createdDate"));
                    user.setLastLoginDate(rs.getTimestamp("lastLoginDate"));
                    user.setProfileImage(rs.getString("profileImage"));
                    user.setActive(rs.getBoolean("isActive"));
                    user.setUpdatedAt(rs.getTimestamp("updatedAt"));

                    return user;
                }
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }

        return null;
    }


    @Override
    public User getUserByEmail(String email) {

        String query = "SELECT * FROM users WHERE email = ?";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement pstmt = con.prepareStatement(query)) {

            pstmt.setString(1, email);

            ResultSet rs = pstmt.executeQuery();

            if (rs.next()) {

                User user = new User();

                user.setId(rs.getInt("id"));
                user.setName(rs.getString("name"));
                user.setEmail(rs.getString("email"));
                user.setPassword(rs.getString("password"));
                user.setPhone(rs.getString("phone"));
                user.setAddress(rs.getString("address"));
                user.setRole(rs.getString("role"));
                user.setCreatedDate(rs.getTimestamp("createdDate"));
                user.setLastLoginDate(rs.getTimestamp("lastLoginDate"));
                user.setProfileImage(rs.getString("profileImage"));
                user.setActive(rs.getBoolean("isActive"));
                user.setUpdatedAt(rs.getTimestamp("updatedAt"));

                return user;
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }

        return null;
    }

    @Override
    public void updateUser(User user) {
    }

    @Override
    public void deleteUser(int id) {
    }

    @Override
    public List<User> getAllUsers() {
        return null;
    }
}