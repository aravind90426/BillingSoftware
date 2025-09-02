package com.aravind.BillingSoftware.repository;

import com.aravind.BillingSoftware.entity.ItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ItemRepository extends JpaRepository<ItemEntity, Long> {

    Optional<ItemEntity> findByItemId(String itemCode);

    Integer countByCategoryId(Long id);



}
