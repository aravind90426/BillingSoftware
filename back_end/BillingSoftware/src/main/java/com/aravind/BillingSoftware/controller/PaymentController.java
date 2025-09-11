package com.aravind.BillingSoftware.controller;

import com.aravind.BillingSoftware.io.request.PaymentRequest;
import com.aravind.BillingSoftware.io.request.PaymentVerificationRequest;
import com.aravind.BillingSoftware.io.response.OrderResponse;
import com.aravind.BillingSoftware.io.response.RazorpayOrderResponse;
import com.aravind.BillingSoftware.service.OrderService;
import com.aravind.BillingSoftware.service.RazorpayService;
import com.razorpay.RazorpayException;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final RazorpayService razorpayService;
    private final OrderService orderService;

    @PostMapping("/create-order")
    public RazorpayOrderResponse createRazorpayOrder(@RequestBody PaymentRequest request) throws RazorpayException{
     return  razorpayService.createOrder(request.getAmount(),request.getCurrency());
    }

    @PostMapping("/verify")
    public OrderResponse verifyPayment( @RequestBody PaymentVerificationRequest request) throws RazorpayException{
     return   orderService.verifyPayment(request);
    }


}
