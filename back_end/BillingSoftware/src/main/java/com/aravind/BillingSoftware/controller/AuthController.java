package com.aravind.BillingSoftware.controller;

import com.aravind.BillingSoftware.io.request.AuthRequest;
import com.aravind.BillingSoftware.io.response.AuthResponse;
import com.aravind.BillingSoftware.service.UserService;
import com.aravind.BillingSoftware.service.implementation.AppUserDetailService;
import com.aravind.BillingSoftware.utill.JWTUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class AuthController {
    @Autowired
    AuthenticationManager authenticationManager;
    @Autowired
    JWTUtil jwtUtil;


    private final UserService userService;
    @Autowired
    private AppUserDetailService appUserDetailService;

    @PostMapping("/login")
    public AuthResponse generateToken(@RequestBody AuthRequest authRequest){
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getEmail(), authRequest.getPassword()));
            String  role  = userService.getUserRole(authRequest.getEmail());
              String jwtToken = jwtUtil.generateToken(authRequest.getEmail());

           return new AuthResponse(authRequest.getEmail(),role,jwtToken);

        }catch (Exception e){
            throw e;
        }
    }
}
