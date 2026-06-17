package com.smartpizza.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.smartpizza.dto.PizzaResponseDTO;
import com.smartpizza.entity.Pizza;
import com.smartpizza.mapper.PizzaMapper;
import com.smartpizza.service.PizzaService;

@RestController
@RequestMapping("/api/pizzas")
public class PizzaController {

    @Autowired
    private PizzaService pizzaService;

    @PostMapping
    public Pizza addPizza(@RequestBody Pizza pizza) {

        return pizzaService.savePizza(pizza);
    }

    @GetMapping
    public List<PizzaResponseDTO> getAllPizzas() {

        return pizzaService.getAllPizzas()
                .stream()
                .map(PizzaMapper::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public PizzaResponseDTO getPizzaById(
            @PathVariable Long id) {

        return PizzaMapper.toDTO(
                pizzaService.getPizzaById(id)
        );
    }

    @PutMapping("/{id}")
    public Pizza updatePizza(
            @PathVariable Long id,
            @RequestBody Pizza pizza) {

        return pizzaService.updatePizza(id, pizza);
    }

    @DeleteMapping("/{id}")
    public String deletePizza(
            @PathVariable Long id) {

        pizzaService.deletePizza(id);

        return "Pizza deleted successfully";
    }
}