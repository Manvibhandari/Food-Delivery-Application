
package com.tap.servlet;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.tap.dao.AddressDAO;
import com.tap.dao.UserDAO;
import com.tap.daoimpl.AddressDAOImpl;
import com.tap.daoimpl.UserDAOImpl;
import com.tap.model.Address;
import com.tap.model.User;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.annotation.MultipartConfig;
import jakarta.servlet.http.Part;

import java.io.IOException;
import java.sql.Date;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@WebServlet("/profile")
@MultipartConfig(
        fileSizeThreshold = 1024 * 1024,
        maxFileSize = 5 * 1024 * 1024,
        maxRequestSize = 6 * 1024 * 1024
)
public class ProfileServlet extends HttpServlet {
    private static final String UPLOAD_DIRECTORY =
            "C:\\Food-Delivery-Application\\FoodDeliveryBackend\\uploads";

    private final Gson gson = new Gson();
    private final UserDAO userDAO = new UserDAOImpl();
    private final AddressDAO addressDAO = new AddressDAOImpl();

    @Override
    protected void doOptions(HttpServletRequest request,
                             HttpServletResponse response) {

        setCorsHeaders(response);
        response.setStatus(HttpServletResponse.SC_OK);
    }

    @Override
    protected void doGet(HttpServletRequest request,
                         HttpServletResponse response)
            throws ServletException, IOException {

        setCorsHeaders(response);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            Integer userId = getLoggedInUserId(request);

            if (userId == null) {
                sendError(response, HttpServletResponse.SC_UNAUTHORIZED,
                        "Please login to view your profile.");
                return;
            }

            User user = userDAO.getUser(userId);

            if (user == null) {
                sendError(response, HttpServletResponse.SC_NOT_FOUND,
                        "User not found.");
                return;
            }

            List<Address> addresses =
                    addressDAO.getAddressesByUserId(userId);

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write(
                    gson.toJson(createProfileResponse(user, addresses))
            );

        } catch (Exception e) {
            e.printStackTrace();
            sendError(response, HttpServletResponse.SC_INTERNAL_SERVER_ERROR,
                    "Unable to fetch profile.");
        }
    }

    @Override
    protected void doPut(HttpServletRequest request,
                         HttpServletResponse response)
            throws ServletException, IOException {

        setCorsHeaders(response);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            Integer userId = getLoggedInUserId(request);

            if (userId == null) {
                sendError(response, HttpServletResponse.SC_UNAUTHORIZED,
                        "Please login to update your profile.");
                return;
            }

            JsonObject json = JsonParser.parseReader(
                    request.getReader()
            ).getAsJsonObject();

            String name = getString(json, "name");
            String phone = getString(json, "phone");
            String alternatePhone = getString(json, "alternatePhone");
            String dateOfBirth = getString(json, "dateOfBirth");
            String gender = getString(json, "gender");

            if (name == null || name.trim().isEmpty()) {
                sendError(response, HttpServletResponse.SC_BAD_REQUEST,
                        "Name cannot be empty.");
                return;
            }

            User user = userDAO.getUser(userId);

            if (user == null) {
                sendError(response, HttpServletResponse.SC_NOT_FOUND,
                        "User not found.");
                return;
            }

            user.setName(name.trim());
            user.setPhone(phone);
            user.setAlternatePhone(alternatePhone);
            user.setGender(gender);

            if (dateOfBirth == null || dateOfBirth.trim().isEmpty()) {
                user.setDateOfBirth(null);
            } else {
                user.setDateOfBirth(Date.valueOf(dateOfBirth));
            }

            // Update personal information.
            userDAO.updateUser(user);

            // Read and save the address list.
            List<Address> addresses =
                    parseAddresses(json, user);

            addressDAO.saveAddresses(userId, addresses);

            // Fetch updated data for the response.
            User updatedUser = userDAO.getUser(userId);

            List<Address> updatedAddresses =
                    addressDAO.getAddressesByUserId(userId);

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write(
                    gson.toJson(
                            createProfileResponse(
                                    updatedUser,
                                    updatedAddresses
                            )
                    )
            );

        } catch (IllegalArgumentException e) {
            sendError(response, HttpServletResponse.SC_BAD_REQUEST,
                    "Invalid date or address information.");
        } catch (Exception e) {
            e.printStackTrace();
            sendError(response, HttpServletResponse.SC_INTERNAL_SERVER_ERROR,
                    "Unable to update profile.");
        }
    }


    @Override
    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        setCorsHeaders(response);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        Path uploadPath = Paths.get(UPLOAD_DIRECTORY).toAbsolutePath().normalize();
        Path newImagePath = null;
        boolean databaseUpdated = false;

        try {
            Integer userId = getLoggedInUserId(request);

            if (userId == null) {
                sendError(response, HttpServletResponse.SC_UNAUTHORIZED,
                        "Please login to upload a profile picture.");
                return;
            }

            User user = userDAO.getUser(userId);

            if (user == null) {
                sendError(response, HttpServletResponse.SC_NOT_FOUND,
                        "User not found.");
                return;
            }

            Part imagePart = request.getPart("profileImage");

            if (imagePart == null || imagePart.getSize() == 0) {
                sendError(response, HttpServletResponse.SC_BAD_REQUEST,
                        "Please select an image.");
                return;
            }

            if (imagePart.getSize() > 5L * 1024 * 1024) {
                sendError(response, HttpServletResponse.SC_BAD_REQUEST,
                        "Image size must not exceed 5 MB.");
                return;
            }

            String contentType = imagePart.getContentType();

            String extension;

            if ("image/jpeg".equalsIgnoreCase(contentType)) {
                extension = ".jpg";
            } else if ("image/png".equalsIgnoreCase(contentType)) {
                extension = ".png";
            } else {
                sendError(response, HttpServletResponse.SC_BAD_REQUEST,
                        "Only JPG and PNG images are supported.");
                return;
            }

            Files.createDirectories(uploadPath);

            String fileName = UUID.randomUUID() + extension;

            newImagePath = uploadPath.resolve(fileName).normalize();

            if (!newImagePath.startsWith(uploadPath)) {
                sendError(response, HttpServletResponse.SC_BAD_REQUEST,
                        "Invalid file path.");
                return;
            }

            try (InputStream inputStream = imagePart.getInputStream()) {
                Files.copy(inputStream, newImagePath);
            }

            String oldImage = user.getProfileImage();

            // Store the image URL path in MySQL.
            user.setProfileImage("/profile-image/" + fileName);

            // Update the database.
            userDAO.updateUser(user);
            databaseUpdated = true;

            // Delete the old image only after the database update succeeds.
            deleteOldProfileImage(oldImage, uploadPath);

            Map<String, String> result = new LinkedHashMap<>();
            result.put("message", "Profile picture uploaded successfully.");
            result.put("profileImage", user.getProfileImage());

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write(gson.toJson(result));

        } catch (Exception e) {

            // If upload or database update fails, remove the new file.
            if (newImagePath != null) {
                try {
                    Files.deleteIfExists(newImagePath);
                } catch (IOException cleanupException) {
                    cleanupException.printStackTrace();
                }
            }

            e.printStackTrace();

            sendError(response, HttpServletResponse.SC_INTERNAL_SERVER_ERROR,
                    "Unable to upload profile picture.");
        }
    }


    private void deleteOldProfileImage(String oldImage, Path uploadPath) {

        if (oldImage == null || oldImage.trim().isEmpty()) {
            return;
        }

        String prefix = "/profile-image/";

        if (!oldImage.startsWith(prefix)) {
            return;
        }

        String oldFileName = oldImage.substring(prefix.length());

        // Allow only a filename, not a directory or path.
        if (oldFileName.isEmpty()
                || !oldFileName.equals(Paths.get(oldFileName).getFileName().toString())) {
            return;
        }

        try {
            Path oldFilePath = uploadPath.resolve(oldFileName).normalize();

            if (oldFilePath.startsWith(uploadPath)) {
                Files.deleteIfExists(oldFilePath);
            }

        } catch (IOException e) {
            // A failed old-file deletion must not undo a successful upload.
            e.printStackTrace();
        }
    }


    private List<Address> parseAddresses(JsonObject json, User user) {

        List<Address> addresses = new ArrayList<>();

        if (!json.has("addresses") || json.get("addresses").isJsonNull()) {
            return addresses;
        }

        JsonArray addressArray = json.getAsJsonArray("addresses");

        for (int i = 0; i < addressArray.size(); i++) {

            JsonObject addressJson = addressArray.get(i).getAsJsonObject();

            Address address = new Address();

            String type = getString(addressJson, "type");

            if (type == null || type.trim().isEmpty()) {
                type = "Other";
            }

            address.setAddressType(type.trim().toUpperCase());
            address.setFullName(user.getName());
            address.setPhone(user.getPhone());

            // The frontend currently provides one combined fullAddress.
            // Store it in the database's street column.
            address.setHouseNumber("");
            address.setStreet(getString(addressJson, "fullAddress"));

            address.setLandmark(getString(addressJson, "landmark"));
            address.setCity(getString(addressJson, "city"));
            address.setState(getString(addressJson, "state"));
            address.setPincode(getString(addressJson, "pincode"));

            address.setDefault(
                    addressJson.has("isDefault")
                            && addressJson.get("isDefault").getAsBoolean()
            );

            addresses.add(address);
        }

        return addresses;
    }

    private Map<String, Object> createProfileResponse(
            User user, List<Address> addresses) {

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("id", user.getId());
        result.put("name", user.getName());
        result.put("email", user.getEmail());
        result.put("phone", user.getPhone());
        result.put("alternatePhone", user.getAlternatePhone());
        result.put("dateOfBirth", user.getDateOfBirth());
        result.put("gender", user.getGender());
        result.put("address", user.getAddress());
        result.put("role", user.getRole());
        result.put("profileImage", user.getProfileImage());

        List<Map<String, Object>> addressList = new ArrayList<>();

        for (Address address : addresses) {

            Map<String, Object> addressMap = new LinkedHashMap<>();

            addressMap.put("id", address.getId());

            String type = address.getAddressType();

            if (type != null) {
                type = type.substring(0, 1).toUpperCase()
                        + type.substring(1).toLowerCase();
            }

            addressMap.put("type", type);

            String fullAddress = address.getStreet();

            if (address.getHouseNumber() != null
                    && !address.getHouseNumber().trim().isEmpty()) {

                fullAddress = address.getHouseNumber() + " "
                        + (fullAddress == null ? "" : fullAddress);
            }

            addressMap.put("fullAddress", fullAddress);
            addressMap.put("landmark", address.getLandmark());
            addressMap.put("city", address.getCity());
            addressMap.put("state", address.getState());
            addressMap.put("pincode", address.getPincode());
            addressMap.put("isDefault", address.isDefault());

            addressList.add(addressMap);
        }

        result.put("addresses", addressList);

        return result;
    }

    private Integer getLoggedInUserId(HttpServletRequest request) {

        HttpSession session = request.getSession(false);

        if (session == null) {
            return null;
        }

        Object userId = session.getAttribute("userId");

        if (userId instanceof Number) {
            return ((Number) userId).intValue();
        }

        return null;
    }

    private String getString(JsonObject json, String key) {

        if (!json.has(key) || json.get(key).isJsonNull()) {
            return null;
        }

        return json.get(key).getAsString();
    }

    private void sendError(HttpServletResponse response,
                           int status,
                           String message) throws IOException {

        response.setStatus(status);

        Map<String, String> error = new LinkedHashMap<>();
        error.put("error", message);

        response.getWriter().write(gson.toJson(error));
    }

    private void setCorsHeaders(HttpServletResponse response) {

        response.setHeader(
                "Access-Control-Allow-Origin",
                "http://localhost:5173"
        );

        response.setHeader(
                "Access-Control-Allow-Credentials",
                "true"
        );

        response.setHeader(
                "Access-Control-Allow-Methods",
                "GET, PUT, POST, OPTIONS"
        );

        response.setHeader(
                "Access-Control-Allow-Headers",
                "Content-Type"
        );
    }
}
