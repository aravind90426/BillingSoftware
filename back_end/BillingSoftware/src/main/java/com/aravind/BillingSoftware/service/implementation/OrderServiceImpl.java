package com.aravind.BillingSoftware.service.implementation;

import com.aravind.BillingSoftware.entity.OrderEntity;
import com.aravind.BillingSoftware.entity.OrderItemEntity;
import com.aravind.BillingSoftware.io.PaymentDetails;
import com.aravind.BillingSoftware.io.PaymentMethod;
import com.aravind.BillingSoftware.io.request.OrderRequest;
import com.aravind.BillingSoftware.io.request.PaymentVerificationRequest;
import com.aravind.BillingSoftware.io.response.OrderResponse;
import com.aravind.BillingSoftware.repository.OrderEntityRepository;
import com.aravind.BillingSoftware.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.awt.print.Pageable;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import static java.util.Arrays.stream;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderEntityRepository orderEntityRepository;

    @Override
    public OrderResponse createOrder(OrderRequest request) {
        OrderEntity newOrder =  convertToOrderEntity(request);
        PaymentDetails paymentDetails = new PaymentDetails();
        paymentDetails.setStatus(newOrder.getPaymentMethod() == PaymentMethod.CASH?
                PaymentDetails.PaymentStatus.COMPLETED : PaymentDetails.PaymentStatus.PENDING);
        newOrder.setPaymentDetails(paymentDetails);

        List<OrderItemEntity> orderItems = request.getCartItems().stream()
                .map(this::convertToOrderItemEntity)
                .collect(Collectors.toList());
       newOrder.setItems(orderItems);

       newOrder = orderEntityRepository.save(newOrder);
       return coverToResponse(newOrder);

    }

    private OrderItemEntity convertToOrderItemEntity(OrderRequest.OrderItemRequest  request) {
        return  OrderItemEntity.builder()
                .itemId(request.getItemId())
                .quantity(request.getQuantity())
                .price(request.getPrice())
                .name(request.getName())
                .build();


    }

    private OrderResponse coverToResponse(OrderEntity newOrder) {
        return OrderResponse.builder()
                .orderId(newOrder.getOrderId())
                .customerName(newOrder.getCustomerName())
                .phoneNumber(newOrder.getPhoneNumber())
                .subtotal(newOrder.getSubtotal())
                .tax(newOrder.getTax())
                .grandTotal(newOrder.getGrandTotal())
                .paymentMethod(newOrder.getPaymentMethod())
                .items(newOrder.getItems().stream()
                        .map(this::convertToItemResponse)
                        .collect(Collectors.toList()))
                .paymentDetails(newOrder.getPaymentDetails())
                .createdAt(newOrder.getCreatedAt())
                .build();

    }

    private OrderResponse.OrderItemResponse convertToItemResponse(OrderItemEntity request) {
        return OrderResponse.OrderItemResponse.builder()
                .itemId(request.getItemId())
                .quantity(request.getQuantity())
                .price(request.getPrice())
                .name(request.getName())
                .build();

    }

    private OrderEntity convertToOrderEntity(OrderRequest request) {
         System.out.println(request );
        return OrderEntity.builder()
                .customerName(request.getCustomerName())
                .phoneNumber(request.getPhoneNumber())
                .subtotal(request.getSubtotal())
                .tax(request.getTax())
                .grandTotal(request.getGrandTotal())
                .paymentMethod(PaymentMethod.valueOf(request.getPaymentMethod()))
                .build();
    }

    @Override
    public void deleteOrder(String orderId) {
        OrderEntity existingOrder = orderEntityRepository.findByOrderId(orderId)
                .orElseThrow(() -> new RuntimeException("Order Not Found"));  // 👈 orElseThrow use pannanum
        orderEntityRepository.delete(existingOrder);
    }


    @Override
    public List<OrderResponse> getLatestOrders() {
        return orderEntityRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::coverToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public OrderResponse verifyPayment(PaymentVerificationRequest request) {

        System.err.println("iam in verifyPayment" + request.getOrderId());
         OrderEntity existingOrder = orderEntityRepository.findByOrderId(request.getOrderId())
                .orElseThrow(() -> new RuntimeException("Order Not Found"));


         System.err.println(existingOrder);

         if(!verifyRazorpaySignature(request.getRazorpayPaymentId(),
                 request.getRazorpayOrderId(),
                 request.getRazorpaySignature())){
                                throw new RuntimeException("Payment verification failed");
         }

         PaymentDetails paymentDetails = existingOrder.getPaymentDetails();
         paymentDetails.setRazorpayPaymentId(request.getRazorpayPaymentId());
         paymentDetails.setRazorpaySignature(request.getRazorpaySignature());
         paymentDetails.setRazorpayOrderId(request.getRazorpayOrderId());
         paymentDetails.setStatus(PaymentDetails.PaymentStatus.COMPLETED);

         existingOrder = orderEntityRepository.save(existingOrder);
         return coverToResponse(existingOrder);

    }

    @Override
    public Double sumSalesByDate(LocalDate date) {
     return   orderEntityRepository.sumSalesByDate(date);
    }

    @Override
    public Long countByOrderDate(LocalDate date) {
        return  orderEntityRepository.countByOrderDate(date);
    }

    @Override
    public List<OrderResponse> findRecentOrders() {
     return   orderEntityRepository.findRecentOrders(PageRequest.of(0,5))
                .stream()
                .map(this::coverToResponse)
                .collect(Collectors.toList());
    }

    private boolean verifyRazorpaySignature(String razorpaySignature, String razorpayOrderId, String razorpaySignature1) {
        return true;
    }
}
