
package com.tap.daoimpl;

import com.tap.dao.AddressDAO;
import com.tap.model.Address;
import com.tap.utility.DBConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class AddressDAOImpl implements AddressDAO {

    @Override
    public void saveAddresses(int userId, List<Address> addresses) {

        String deleteQuery = "DELETE FROM addresses WHERE userId = ?";

        String insertQuery = "INSERT INTO addresses " +
                "(userId, addressType, fullName, phone, houseNumber, street, " +
                "landmark, city, state, pincode, latitude, longitude, isDefault) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        Connection connection = null;

        try {
            connection = DBConnection.getConnection();
            connection.setAutoCommit(false);

            try (PreparedStatement deleteStatement =
                         connection.prepareStatement(deleteQuery)) {

                deleteStatement.setInt(1, userId);
                deleteStatement.executeUpdate();
            }

            try (PreparedStatement insertStatement =
                         connection.prepareStatement(insertQuery)) {

                for (Address address : addresses) {

                    insertStatement.setInt(1, userId);
                    insertStatement.setString(2, address.getAddressType());
                    insertStatement.setString(3,
                            address.getFullName() == null ? "" : address.getFullName());
                    insertStatement.setString(4,
                            address.getPhone() == null ? "" : address.getPhone());
                    insertStatement.setString(5, address.getHouseNumber());
                    insertStatement.setString(6, address.getStreet());
                    insertStatement.setString(7, address.getLandmark());
                    insertStatement.setString(8, address.getCity());
                    insertStatement.setString(9, address.getState());
                    insertStatement.setString(10, address.getPincode());

                    if (address.getLatitude() == null) {
                        insertStatement.setNull(11, java.sql.Types.DOUBLE);
                    } else {
                        insertStatement.setDouble(11, address.getLatitude());
                    }

                    if (address.getLongitude() == null) {
                        insertStatement.setNull(12, java.sql.Types.DOUBLE);
                    } else {
                        insertStatement.setDouble(12, address.getLongitude());
                    }

                    insertStatement.setBoolean(13, address.isDefault());

                    insertStatement.addBatch();
                }

                insertStatement.executeBatch();
            }

            connection.commit();

        } catch (SQLException e) {

            try {
                if (connection != null) {
                    connection.rollback();
                }
            } catch (SQLException rollbackException) {
                e.addSuppressed(rollbackException);
            }

            throw new RuntimeException("Error saving addresses", e);

        } finally {

            if (connection != null) {
                try {
                    connection.setAutoCommit(true);
                    connection.close();
                } catch (SQLException e) {
                    e.printStackTrace();
                }
            }
        }
    }

    @Override
    public List<Address> getAddressesByUserId(int userId) {

        List<Address> addresses = new ArrayList<>();

        String query = "SELECT * FROM addresses WHERE userId = ? ORDER BY id";

        try (Connection connection = DBConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(query)) {

            statement.setInt(1, userId);

            try (ResultSet rs = statement.executeQuery()) {

                while (rs.next()) {

                    Address address = new Address();

                    address.setId(rs.getInt("id"));
                    address.setUserId(rs.getInt("userId"));
                    address.setAddressType(rs.getString("addressType"));
                    address.setFullName(rs.getString("fullName"));
                    address.setPhone(rs.getString("phone"));
                    address.setHouseNumber(rs.getString("houseNumber"));
                    address.setStreet(rs.getString("street"));
                    address.setLandmark(rs.getString("landmark"));
                    address.setCity(rs.getString("city"));
                    address.setState(rs.getString("state"));
                    address.setPincode(rs.getString("pincode"));

                    double latitude = rs.getDouble("latitude");
                    if (!rs.wasNull()) {
                        address.setLatitude(latitude);
                    }

                    double longitude = rs.getDouble("longitude");
                    if (!rs.wasNull()) {
                        address.setLongitude(longitude);
                    }

                    address.setDefault(rs.getBoolean("isDefault"));
                    address.setCreatedAt(rs.getTimestamp("createdAt"));
                    address.setUpdatedAt(rs.getTimestamp("updatedAt"));

                    addresses.add(address);
                }
            }

        } catch (SQLException e) {
            throw new RuntimeException("Error fetching addresses", e);
        }

        return addresses;
    }

    @Override
    public void deleteAddressesByUserId(int userId) {

        String query = "DELETE FROM addresses WHERE userId = ?";

        try (Connection connection = DBConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(query)) {

            statement.setInt(1, userId);
            statement.executeUpdate();

        } catch (SQLException e) {
            throw new RuntimeException("Error deleting addresses", e);
        }
    }
}
