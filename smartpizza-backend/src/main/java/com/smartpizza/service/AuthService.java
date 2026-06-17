package com.smartpizza.service;

import com.smartpizza.dto.LoginRequest;
import com.smartpizza.dto.LoginResponse;
import com.smartpizza.dto.RegisterRequest;

public interface AuthService {

    String register(RegisterRequest request);

    LoginResponse login(LoginRequest request);
}