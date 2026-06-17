package com.smartpizza.service;

import java.util.List;

import com.smartpizza.entity.Pizza;

public interface PizzaService {

    Pizza savePizza(Pizza pizza);

    List<Pizza> getAllPizzas();

    Pizza getPizzaById(Long id);

    Pizza updatePizza(Long id, Pizza pizza);

    void deletePizza(Long id);
}