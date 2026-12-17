
package com.tap.dao;

import com.tap.model.Address;
import java.util.List;

public interface AddressDAO {

    void saveAddresses(int userId, List<Address> addresses);

    List<Address> getAddressesByUserId(int userId);

    void deleteAddressesByUserId(int userId);
}
