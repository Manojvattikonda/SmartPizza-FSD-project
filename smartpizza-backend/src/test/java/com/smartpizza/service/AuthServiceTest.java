package com.smartpizza.service;

import com.smartpizza.dto.LoginRequest;
import com.smartpizza.dto.LoginResponse;
import com.smartpizza.dto.RegisterRequest;
import com.smartpizza.entity.Role;
import com.smartpizza.entity.User;
import com.smartpizza.repository.UserRepository;
import com.smartpizza.security.JwtService;
import com.smartpizza.service.impl.AuthServiceImpl;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthServiceImpl authService;

    @Test
    void testRegisterUser() {

        RegisterRequest request = new RegisterRequest();

        request.setName("Chani");
        request.setEmail("chani@gmail.com");
        request.setPassword("password123");
        request.setRole(Role.CUSTOMER);

        when(userRepository.findByEmail(request.getEmail()))
                .thenReturn(Optional.empty());

        when(passwordEncoder.encode(request.getPassword()))
                .thenReturn("encodedPassword");

        String result = authService.register(request);

        assertEquals(
                "User Registered Successfully",
                result
        );

        verify(userRepository, times(1))
                .save(any(User.class));
    }

    @Test
    void testLoginUser() {

        LoginRequest request = new LoginRequest();

        request.setEmail("admin@gmail.com");
        request.setPassword("admin123");

        User user = User.builder()
                .id(1L)
                .name("Admin")
                .email("admin@gmail.com")
                .password("encodedPassword")
                .role(Role.ADMIN)
                .build();

        when(userRepository.findByEmail(request.getEmail()))
                .thenReturn(Optional.of(user));

        when(passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()))
                .thenReturn(true);

        when(jwtService.generateToken(
                user.getEmail(),
                user.getRole().name()))
                .thenReturn("sample-jwt-token");

        LoginResponse response =
                authService.login(request);

        assertEquals(
                "sample-jwt-token",
                response.getToken()
        );

        assertEquals(
                1L,
                response.getUserId()
        );

        assertEquals(
                "Admin",
                response.getName()
        );

        assertEquals(
                "ADMIN",
                response.getRole()
        );
    }
}
