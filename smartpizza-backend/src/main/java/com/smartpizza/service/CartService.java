package com.smartpizza.service;

import java.util.List;

import com.smartpizza.entity.Cart;

public interface CartService {

    Cart addToCart(Cart cart);

    List<Cart> getAllCartItems();

    void removeFromCart(Long id);
}
