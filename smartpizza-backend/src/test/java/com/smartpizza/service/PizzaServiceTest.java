package com.smartpizza.service;

import com.smartpizza.entity.Pizza;
import com.smartpizza.repository.PizzaRepository;
import com.smartpizza.service.impl.PizzaServiceImpl;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PizzaServiceTest {

    @Mock
    private PizzaRepository pizzaRepository;

    @InjectMocks
    private PizzaServiceImpl pizzaService;

    @Test
    void testGetAllPizzas() {

        Pizza pizza1 = new Pizza();
        pizza1.setId(1L);
        pizza1.setName("Margherita");

        Pizza pizza2 = new Pizza();
        pizza2.setId(2L);
        pizza2.setName("Farmhouse");

        when(pizzaRepository.findAll())
                .thenReturn(Arrays.asList(pizza1, pizza2));

        List<Pizza> pizzas = pizzaService.getAllPizzas();

        assertEquals(2, pizzas.size());

        verify(pizzaRepository, times(1))
                .findAll();
    }
}