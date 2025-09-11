package com.aravind.BillingSoftware.service.implementation;

import com.aravind.BillingSoftware.io.response.RazorpayOrderResponse;
import com.aravind.BillingSoftware.service.RazorpayService;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import lombok.RequiredArgsConstructor;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor
public class RazorpayServiuceImpl implements RazorpayService {


    @Value("${razorpay.key.id}")
    private  String razorpayKeyId;

    @Value("${razorpay.key.secret}")
    private String razorpayKeySecret;

    @Override
    public RazorpayOrderResponse createOrder(Double amount, String currency) throws RazorpayException {
        RazorpayClient razorpayClient = new RazorpayClient(razorpayKeyId,razorpayKeySecret);
        JSONObject orderReq = new JSONObject();
        orderReq.put("amount",amount*100);
        orderReq.put("currency",currency);
        orderReq.put("receipt","order_rcptid"+System.currentTimeMillis());
        orderReq.put("payment_capture",1);
     Order order = razorpayClient.orders.create(orderReq);
    return convertToResponse(order);

    }

    private RazorpayOrderResponse convertToResponse(Order order) {
            return  RazorpayOrderResponse.builder()
                    .id(order.get("id"))
                    .entity(order.get("entity"))
                    .amount(order.get("amount"))
                    .currency(order.get("currency"))
                    .status(order.get("status"))
                    .created_at(order.get("created_at"))
                    .receipt(order.get("receipt"))
                    .build();

    }
}

