package com.aravind.BillingSoftware.service;

import com.aravind.BillingSoftware.io.response.RazorpayOrderResponse;
import com.razorpay.RazorpayException;


public interface RazorpayService {




      RazorpayOrderResponse createOrder(Double amount, String currency) throws RazorpayException;
}
