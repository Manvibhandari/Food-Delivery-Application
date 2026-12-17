
package com.tap.servlet;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@WebServlet("/profile-image/*")
public class ProfileImageServlet extends HttpServlet {

    private static final String UPLOAD_DIRECTORY =
            "C:\\Food-Delivery-Application\\FoodDeliveryBackend\\uploads";

    @Override
    protected void doGet(HttpServletRequest request,
                         HttpServletResponse response)
            throws ServletException, IOException {

        String fileName = request.getPathInfo();

        if (fileName == null || fileName.length() <= 1) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST,
                    "Image filename is required.");
            return;
        }

        fileName = fileName.substring(1);

        // Accept only generated UUID filenames with JPG or PNG extensions.
        if (!fileName.matches(
                "[a-fA-F0-9-]{36}\\.(jpg|png)")) {

            response.sendError(HttpServletResponse.SC_BAD_REQUEST,
                    "Invalid image filename.");
            return;
        }

        Path uploadDirectory =
                Paths.get(UPLOAD_DIRECTORY).toAbsolutePath().normalize();

        Path imagePath =
                uploadDirectory.resolve(fileName).normalize();

        if (!imagePath.startsWith(uploadDirectory)
                || !Files.isRegularFile(imagePath)) {

            response.sendError(HttpServletResponse.SC_NOT_FOUND,
                    "Profile image not found.");
            return;
        }

        String contentType;

        if (fileName.endsWith(".png")) {
            contentType = "image/png";
        } else {
            contentType = "image/jpeg";
        }

        response.setContentType(contentType);
        response.setContentLengthLong(Files.size(imagePath));

        // Prevent browsers from caching outdated profile images.
        response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");

        Files.copy(imagePath, response.getOutputStream());
    }
}
