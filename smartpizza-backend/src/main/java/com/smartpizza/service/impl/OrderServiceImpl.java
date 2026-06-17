package com.smartpizza.service.impl;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.smartpizza.entity.Cart;
import com.smartpizza.entity.Order;
import com.smartpizza.entity.OrderItem;
import com.smartpizza.entity.User;
import com.smartpizza.repository.CartRepository;
import com.smartpizza.repository.OrderItemRepository;
import com.smartpizza.repository.OrderRepository;
import com.smartpizza.repository.UserRepository;
import com.smartpizza.service.OrderService;

@Service
public class OrderServiceImpl implements OrderService {

    private static final Logger logger =
            LoggerFactory.getLogger(OrderServiceImpl.class);

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public Order addOrder(Order order) {

        logger.info("Creating new order");

        Order savedOrder = orderRepository.save(order);

        logger.info("Order created successfully with ID: {}",
                savedOrder.getId());

        return savedOrder;
    }

    @Override
    public List<Order> getAllOrders() {

        logger.info("Fetching all orders");

        return orderRepository.findAll();
    }

    @Override
    public Order getOrderById(Long id) {

        logger.info("Fetching order with ID: {}", id);

        return orderRepository.findById(id).orElse(null);
    }

    @Override
    public void deleteOrder(Long id) {

        logger.info("Deleting order with ID: {}", id);

        orderRepository.deleteById(id);

        logger.info("Order deleted successfully: {}", id);
    }

    @Override
    public Order placeOrder(Long userId) {

        logger.info("Placing order for user ID: {}", userId);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> {

                    logger.error("User not found: {}", userId);

                    return new RuntimeException("User not found");
                });

        List<Cart> cartItems = cartRepository.findByUserId(userId);

        if (cartItems.isEmpty()) {

            logger.error("Cart is empty for user ID: {}", userId);

            throw new RuntimeException("Cart is empty");
        }

        double totalAmount = 0;

        for (Cart cart : cartItems) {

            totalAmount +=
                    cart.getPizza().getPrice()
                            * cart.getQuantity();
        }

        Order order = new Order();

        order.setUser(user);
        order.setStatus("PLACED");
        order.setTotalAmount(totalAmount);

        Order savedOrder = orderRepository.save(order);

        logger.info("Order created with ID: {}",
                savedOrder.getId());

        for (Cart cart : cartItems) {

            OrderItem item = new OrderItem();

            item.setOrder(savedOrder);
            item.setPizza(cart.getPizza());
            item.setQuantity(cart.getQuantity());

            item.setPrice(
                    cart.getPizza().getPrice()
                            * cart.getQuantity());

            orderItemRepository.save(item);
        }

        logger.info("Order items created successfully for order ID: {}",
                savedOrder.getId());

        cartRepository.deleteAll(cartItems);

        logger.info("Cart cleared for user ID: {}", userId);

        logger.info("Order placement completed successfully");

        return savedOrder;
    }

    @Override
    public List<Order> getOrdersByUser(Long userId) {

        logger.info("Fetching orders for user ID: {}", userId);

        return orderRepository.findByUserId(userId);
    }
}