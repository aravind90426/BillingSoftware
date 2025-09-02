package com.aravind.BillingSoftware.service;

import com.aravind.BillingSoftware.io.request.UserRequest;
import com.aravind.BillingSoftware.io.response.UserResponse;
import org.springframework.stereotype.Service;

import java.util.List;

public interface UserService {

   UserResponse createUser(UserRequest req);

   String getUserRole(String email);

   UserResponse getUser(String email);

   List<UserResponse> getAllUsers();

   void deleteUser(String id);
}
