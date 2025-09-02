package com.aravind.BillingSoftware.service.implementation;


import com.aravind.BillingSoftware.entity.UserEntity;
import com.aravind.BillingSoftware.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class AdminUserInitializer {

    @Bean
    public CommandLineRunner createAdminUser(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByEmail("admin1@gmail.com").isEmpty()) {
                UserEntity admin = UserEntity.builder()
                        .userId(UUID.randomUUID().toString())
                        .email("admin1@gmail.com")
                        .password(passwordEncoder.encode("admin123"))
                        .role("ROLE_ADMIN")
                        .name("Default Admin")
                        .build();

                userRepository.save(admin);

                System.out.println("Default admin user created!");
            }

        };
    }
}
