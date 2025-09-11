package com.aravind.BillingSoftware.service;

import com.aravind.BillingSoftware.io.request.OrderRequest;
import com.aravind.BillingSoftware.io.request.PaymentVerificationRequest;
import com.aravind.BillingSoftware.io.response.OrderResponse;

import java.awt.print.Pageable;
import java.time.LocalDate;
import java.util.List;

public interface OrderService {

     OrderResponse createOrder(OrderRequest request);

    void  deleteOrder(String orderId);

    List<OrderResponse> getLatestOrders();

    OrderResponse verifyPayment(PaymentVerificationRequest request);

     Double sumSalesByDate(LocalDate date);

      Long  countByOrderDate(LocalDate date);

     List<OrderResponse> findRecentOrders();
}
