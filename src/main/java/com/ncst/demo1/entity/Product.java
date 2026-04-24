package com.ncst.demo1.entity;
import jakarta.persistence.*;
@Entity
@Table(name = "products")
public class Product {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private Double price;
    private Double originalPrice;
    private String image;
    private Integer sales;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Double getOriginalPrice() {
        return originalPrice;
    }

    public void setOriginalPrice(Double originalPrice) {
        this.originalPrice = originalPrice;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public Integer getSales() {
        return sales;
    }

    public void setSales(Integer sales) {
        this.sales = sales;
    }

    // 必须有无参构造
    public Product() {}
    public Product(String name, Double price, Double originalPrice, String image, Integer sales) {
        this.name = name; this.price = price; this.originalPrice = originalPrice; this.image = image; this.sales = sales;
    }
    // 生成所有 getter/setter（IDEA 快捷键 Alt+Insert）
}