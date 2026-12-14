package com.tap.model;
import java.sql.Timestamp;

public class Menu {
    private int id;
    private int restaurantId;
    private String itemName;
    private String description;
    private String category;
    private String foodType;
    private double price;
    private String itemImage;
    private int preparationTime;
    private boolean isAvailable;
    private boolean isPopular;
    private Timestamp createdAt;
    private Timestamp updatedAt;


    //contrustor
    public Menu() {
        this.restaurantId = restaurantId;
        this.id = id;
        this.itemName = itemName;
        this.description = description;
        this.category = category;
        this.foodType = foodType;
        this.price = price;
        this.itemImage = itemImage;
        this.preparationTime = preparationTime;
        this.isAvailable = isAvailable;
        this.isPopular = isPopular;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    //setters and getters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getRestaurantId() {
        return restaurantId;
    }

    public void setRestaurantId(int restaurantId) {
        this.restaurantId = restaurantId;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getFoodType() {
        return foodType;
    }

    public void setFoodType(String foodType) {
        this.foodType = foodType;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getItemImage() {
        return itemImage;
    }

    public void setItemImage(String itemImage) {
        this.itemImage = itemImage;
    }

    public int getPreparationTime() {
        return preparationTime;
    }

    public void setPreparationTime(int preparationTime) {
        this.preparationTime = preparationTime;
    }

    public boolean isAvailable() {
        return isAvailable;
    }

    public void setAvailable(boolean available) {
        isAvailable = available;
    }

    public boolean isPopular() {
        return isPopular;
    }

    public void setPopular(boolean popular) {
        isPopular = popular;
    }

    public Timestamp getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Timestamp createdAt) {
        this.createdAt = createdAt;
    }

    public Timestamp getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Timestamp updatedAt) {
        this.updatedAt = updatedAt;
    }


    //tostring method
    @Override
    public String toString() {
        return "Menu{" +
                "id=" + id +
                ", restaurantId=" + restaurantId +
                ", itemName='" + itemName + '\'' +
                ", description='" + description + '\'' +
                ", category='" + category + '\'' +
                ", foodType='" + foodType + '\'' +
                ", price=" + price +
                ", itemImage='" + itemImage + '\'' +
                ", preparationTime=" + preparationTime +
                ", isAvailable=" + isAvailable +
                ", isPopular=" + isPopular +
                ", createdAt=" + createdAt +
                ", updatedAt=" + updatedAt +
                '}';
    }
}
