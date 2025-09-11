package com.aravind.BillingSoftware.repository;

import com.aravind.BillingSoftware.entity.OrderItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemEnitityRepository  extends JpaRepository<OrderItemEntity, Long> {
}
