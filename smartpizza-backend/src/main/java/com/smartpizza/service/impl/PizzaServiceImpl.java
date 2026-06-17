package com.smartpizza.service.impl;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.smartpizza.entity.Pizza;
import com.smartpizza.repository.PizzaRepository;
import com.smartpizza.service.PizzaService;

@Service
public class PizzaServiceImpl implements PizzaService {

    private static final Logger logger =
            LoggerFactory.getLogger(PizzaServiceImpl.class);

    @Autowired
    private PizzaRepository pizzaRepository;

    @Override
    public Pizza savePizza(Pizza pizza) {

        logger.info("Adding pizza: {}", pizza.getName());

        Pizza savedPizza = pizzaRepository.save(pizza);

        logger.info("Pizza added successfully with ID: {}",
                savedPizza.getId());

        return savedPizza;
    }

    @Override
    public List<Pizza> getAllPizzas() {

        logger.info("Fetching all pizzas");

        return pizzaRepository.findAll();
    }

    @Override
    public Pizza getPizzaById(Long id) {

        logger.info("Fetching pizza with ID: {}", id);

        return pizzaRepository.findById(id).orElse(null);
    }

    @Override
    public Pizza updatePizza(Long id, Pizza pizza) {

        logger.info("Updating pizza with ID: {}", id);

        Pizza existingPizza =
                pizzaRepository.findById(id).orElse(null);

        if (existingPizza == null) {

            logger.error("Pizza not found with ID: {}", id);

            return null;
        }

        existingPizza.setName(pizza.getName());
        existingPizza.setDescription(pizza.getDescription());
        existingPizza.setPrice(pizza.getPrice());
        existingPizza.setSize(pizza.getSize());
        existingPizza.setCategory(pizza.getCategory());
        existingPizza.setImageUrl(pizza.getImageUrl());
        existingPizza.setAvailable(pizza.getAvailable());

        logger.info("Pizza updated successfully: {}", id);

        return pizzaRepository.save(existingPizza);
    }

    @Override
    public void deletePizza(Long id) {

        logger.info("Deleting pizza with ID: {}", id);

        pizzaRepository.deleteById(id);

        logger.info("Pizza deleted successfully: {}", id);
    }
}
