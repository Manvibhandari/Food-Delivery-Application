package com.tap.model;

import java.sql.Timestamp;

public class User {

    private int id;
    private String name;
    private String email;
    private String password;
    private String phone;
    private String address;
    private String role;
    private Timestamp createdDate;
    private Timestamp lastLoginDate;
    private String profileImage;
    private boolean isActive;
    private Timestamp updatedAt;

    // 1. Zero-parameter constructor
    public User() {
    }

    // 2. Parameterized constructor with ID
    public User(int id, String name, String email, String password,
                String phone, String address, String role,
                Timestamp createdDate, Timestamp lastLoginDate,
                String profileImage, boolean isActive, Timestamp updatedAt) {

        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.address = address;
        this.role = role;
        this.createdDate = createdDate;
        this.lastLoginDate = lastLoginDate;
        this.profileImage = profileImage;
        this.isActive = isActive;
        this.updatedAt = updatedAt;
    }

    // 3. Parameterized constructor without ID
    public User(String name, String email, String password,
                String phone, String address, String role,
                Timestamp createdDate, Timestamp lastLoginDate,
                String profileImage, boolean isActive, Timestamp updatedAt) {

        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.address = address;
        this.role = role;
        this.createdDate = createdDate;
        this.lastLoginDate = lastLoginDate;
        this.profileImage = profileImage;
        this.isActive = isActive;
        this.updatedAt = updatedAt;
    }

    // 4. Getters and Setters

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public Timestamp getCreatedDate() {
        return createdDate;
    }

    public void setCreatedDate(Timestamp createdDate) {
        this.createdDate = createdDate;
    }

    public Timestamp getLastLoginDate() {
        return lastLoginDate;
    }

    public void setLastLoginDate(Timestamp lastLoginDate) {
        this.lastLoginDate = lastLoginDate;
    }

    public String getProfileImage() {
        return profileImage;
    }

    public void setProfileImage(String profileImage) {
        this.profileImage = profileImage;
    }

    public boolean isActive() {
        return isActive;
    }

    public void setActive(boolean active) {
        isActive = active;
    }

    public Timestamp getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Timestamp updatedAt) {
        this.updatedAt = updatedAt;
    }

    // 5. toString() method
    @Override
    public String toString() {
        return "User{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", email='" + email + '\'' +
                ", password='" + password + '\'' +
                ", phone='" + phone + '\'' +
                ", address='" + address + '\'' +
                ", role='" + role + '\'' +
                ", createdDate=" + createdDate +
                ", lastLoginDate=" + lastLoginDate +
                ", profileImage='" + profileImage + '\'' +
                ", isActive=" + isActive +
                ", updatedAt=" + updatedAt +
                '}';
    }
}
