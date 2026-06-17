package com.smartpizza.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "pizzas")
@Data
public class Pizza {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String description;

    private Double price;

    private String size;

    private String category;

    private String imageUrl;

    private Boolean available;
}