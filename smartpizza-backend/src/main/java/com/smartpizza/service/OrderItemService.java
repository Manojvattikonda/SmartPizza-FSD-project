package com.smartpizza.service;

import java.util.List;
import com.smartpizza.entity.OrderItem;

public interface OrderItemService {

    OrderItem addOrderItem(OrderItem orderItem);

    List<OrderItem> getAllOrderItems();

    OrderItem getOrderItemById(Long id);

    void deleteOrderItem(Long id);
}
