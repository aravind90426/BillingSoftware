package com.aravind.BillingSoftware.controller;

import com.aravind.BillingSoftware.io.request.UserRequest;
import com.aravind.BillingSoftware.io.response.UserResponse;
import com.aravind.BillingSoftware.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin")
public class UserController {
    private final UserService userService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse registerUser(@RequestBody UserRequest userRequest) {
    try{
        return  userService.createUser(userRequest);
    }
    catch(Exception e){
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unable to create user"+e.getMessage());
    }
    }

    @GetMapping("/users")
    public List<UserResponse> getAllUsers() {
        System.out.println("Users init");
        return userService.getAllUsers();
    }

    @DeleteMapping("/users/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteUser(@PathVariable String id) {
        try {
            userService.deleteUser(id);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User Not Found: " + e.getMessage());
        }
    }


}
