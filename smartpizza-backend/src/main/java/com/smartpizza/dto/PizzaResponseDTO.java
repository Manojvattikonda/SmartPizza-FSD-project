package com.smartpizza.dto;

import lombok.Data;

@Data
public class PizzaResponseDTO {

    private Long id;

    private String name;

    private String description;

    private Double price;

    private String size;

    private String category;

    private String imageUrl;

    private Boolean available;
}