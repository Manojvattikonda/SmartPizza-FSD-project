package com.smartpizza.mapper;

import com.smartpizza.dto.PizzaResponseDTO;
import com.smartpizza.entity.Pizza;

public class PizzaMapper {

    public static PizzaResponseDTO toDTO(Pizza pizza) {

        PizzaResponseDTO dto = new PizzaResponseDTO();

        dto.setId(pizza.getId());
        dto.setName(pizza.getName());
        dto.setDescription(pizza.getDescription());
        dto.setPrice(pizza.getPrice());
        dto.setSize(pizza.getSize());
        dto.setCategory(pizza.getCategory());
        dto.setImageUrl(pizza.getImageUrl());
        dto.setAvailable(pizza.getAvailable());

        return dto;
    }
}
