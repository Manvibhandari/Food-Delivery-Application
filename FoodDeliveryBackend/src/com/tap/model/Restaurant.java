package com.tap.model;
import java.sql.Timestamp;

public class Restaurant {
    private int id;
    private int ownerId;
    private String restaurantName;
    private String description;
    private String email;
    private String phone;
    private String address;
    private String city;
    private String state;
    private String pincode;
    private String cuisineType;
    private String openingTime;
    private String closingTime;
    private String restaurantImage;
    private double averageRating;
    private boolean isActive;
    private Timestamp createdAt;
    private Timestamp updatedAt;


    public void setId(int id) {
        this.id = id;
    }

    public Restaurant() {
        this.id = id;
        this.ownerId = ownerId;
        this.restaurantName = restaurantName;
        this.description = description;
        this.email = email;
        this.phone = phone;
        this.cuisineType = cuisineType;
        this.pincode = pincode;
        this.state = state;
        this.city = city;
        this.address = address;
        this.openingTime = openingTime;
        this.closingTime = closingTime;
        this.restaurantImage = restaurantImage;
        this.averageRating = averageRating;
    }


    //getters method
    public int getId() {
        return id;
    }

    public int getOwnerId() {
        return ownerId;
    }

    public String getRestaurantName() {
        return restaurantName;
    }

    public String getDescription() {
        return description;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public String getCity() {
        return city;
    }

    public String getPincode() {
        return pincode;
    }

    public String getAddress() {
        return address;
    }

    public String getState() {
        return state;
    }

    public String getCuisineType() {
        return cuisineType;
    }

    public String getOpeningTime() {
        return openingTime;
    }

    public String getClosingTime() {
        return closingTime;
    }

    public String getRestaurantImage() {
        return restaurantImage;
    }

    public double getAverageRating() {
        return averageRating;
    }

    public boolean isActive() {
        return isActive;
    }

    public Timestamp getCreatedAt() {
        return createdAt;
    }

    public Timestamp getUpdatedAt() {
        return updatedAt;
    }


    //setters methods
    public void setOwnerId(int ownerId) {
        this.ownerId = ownerId;
    }

    public void setRestaurantName(String restaurantName) {
        this.restaurantName = restaurantName;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public void setState(String state) {
        this.state = state;
    }

    public void setPincode(String pincode) {
        this.pincode = pincode;
    }

    public void setCuisineType(String cuisineType) {
        this.cuisineType = cuisineType;
    }

    public void setOpeningTime(String openingTime) {
        this.openingTime = openingTime;
    }

    public void setClosingTime(String closingTime) {
        this.closingTime = closingTime;
    }

    public void setRestaurantImage(String restaurantImage) {
        this.restaurantImage = restaurantImage;
    }

    public void setAverageRating(double averageRating) {
        this.averageRating = averageRating;
    }

    public void setActive(boolean active) {
        isActive = active;
    }

    public void setCreatedAt(Timestamp createdAt) {
        this.createdAt = createdAt;
    }

    public void setUpdatedAt(Timestamp updatedAt) {
        this.updatedAt = updatedAt;
    }

    //to string methods

    @Override
    public String toString() {
        return "Restaurant{" +
                "id=" + id +
                ", ownerId=" + ownerId +
                ", restaurantName='" + restaurantName + '\'' +
                ", description='" + description + '\'' +
                ", email='" + email + '\'' +
                ", phone='" + phone + '\'' +
                ", address='" + address + '\'' +
                ", city='" + city + '\'' +
                ", state='" + state + '\'' +
                ", pincode='" + pincode + '\'' +
                ", cuisineType='" + cuisineType + '\'' +
                ", openingTime='" + openingTime + '\'' +
                ", closingTime='" + closingTime + '\'' +
                ", restaurantImage='" + restaurantImage + '\'' +
                ", averageRating=" + averageRating +
                ", isActive=" + isActive +
                ", createdAt=" + createdAt +
                ", updatedAt=" + updatedAt +
                '}';
    }
}
