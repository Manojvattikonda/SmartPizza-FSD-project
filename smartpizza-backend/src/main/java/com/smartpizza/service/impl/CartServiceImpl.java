package com.smartpizza.service.impl;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.smartpizza.entity.Cart;
import com.smartpizza.repository.CartRepository;
import com.smartpizza.service.CartService;

@Service
public class CartServiceImpl implements CartService {

    private static final Logger logger =
            LoggerFactory.getLogger(CartServiceImpl.class);

    @Autowired
    private CartRepository cartRepository;

    @Override
    public Cart addToCart(Cart cart) {

        logger.info("Adding pizza to cart for user ID: {}",
                cart.getUser().getId());

        Cart savedCart = cartRepository.save(cart);

        logger.info("Cart item created with ID: {}",
                savedCart.getId());

        return savedCart;
    }

    @Override
    public List<Cart> getAllCartItems() {

        logger.info("Fetching all cart items");

        return cartRepository.findAll();
    }

    @Override
    public void removeFromCart(Long id) {

        logger.info("Removing cart item with ID: {}", id);

        cartRepository.deleteById(id);

        logger.info("Cart item removed successfully: {}", id);
    }
}
