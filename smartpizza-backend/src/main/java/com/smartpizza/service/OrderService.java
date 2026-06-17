package com.smartpizza.service;

import java.util.List;

import com.smartpizza.entity.Order;

public interface OrderService {

    Order addOrder(Order order);

    List<Order> getAllOrders();

    Order getOrderById(Long id);

    void deleteOrder(Long id);

    Order placeOrder(Long userId);

    List<Order> getOrdersByUser(Long userId);
}