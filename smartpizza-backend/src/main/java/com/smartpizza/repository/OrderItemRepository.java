package com.smartpizza.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartpizza.entity.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

}