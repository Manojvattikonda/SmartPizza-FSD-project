package com.smartpizza.service.impl;

import com.smartpizza.dto.LoginRequest;
import com.smartpizza.dto.LoginResponse;
import com.smartpizza.dto.RegisterRequest;
import com.smartpizza.entity.Role;
import com.smartpizza.entity.User;
import com.smartpizza.repository.UserRepository;
import com.smartpizza.security.JwtService;
import com.smartpizza.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private static final Logger logger =
            LoggerFactory.getLogger(AuthServiceImpl.class);

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;

    @Override
    public String register(RegisterRequest request) {

        logger.info("Registration request received for email: {}",
                request.getEmail());

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {

            logger.warn("Registration failed. Email already exists: {}",
                    request.getEmail());

            return "Email already exists";
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(
                        request.getRole() == null
                                ? Role.CUSTOMER
                                : request.getRole()
                )
                .build();

        userRepository.save(user);

        logger.info("User registered successfully: {}",
                request.getEmail());

        return "User Registered Successfully";
    }

    @Override
    public LoginResponse login(LoginRequest request) {

        logger.info("Login attempt for email: {}",
                request.getEmail());

        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {

            logger.error("Login failed. Invalid email: {}",
                    request.getEmail());

            throw new RuntimeException("Invalid Email");
        }

        boolean passwordMatches =
                passwordEncoder.matches(
                        request.getPassword(),
                        user.getPassword()
                );

        if (!passwordMatches) {

            logger.error("Login failed. Invalid password for user: {}",
                    request.getEmail());

            throw new RuntimeException("Invalid Password");
        }

        logger.info("Login successful for user: {} with role: {}",
                request.getEmail(),
                user.getRole());

        String token =
                jwtService.generateToken(
                        user.getEmail(),
                        user.getRole().name()
                );

        return new LoginResponse(
                token,
                user.getId(),
                user.getName(),
                user.getRole().name()
        );
    }
}
