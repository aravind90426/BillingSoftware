package com.aravind.BillingSoftware.controller;

import com.aravind.BillingSoftware.io.request.OrderRequest;
import com.aravind.BillingSoftware.io.response.OrderResponse;
import com.aravind.BillingSoftware.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/orders")
public class OrderController {


    private final OrderService orderService;


    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse createOrder(@RequestBody OrderRequest orderRequest) {
        return orderService.createOrder(orderRequest);

    }

    @DeleteMapping("/{orderId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteOrder(@PathVariable String orderId) {
        orderService.deleteOrder(orderId);
    }

 @GetMapping("/latest")
    public List<OrderResponse> getLatesOrders() {
        return  orderService.getLatestOrders();
    }

}
