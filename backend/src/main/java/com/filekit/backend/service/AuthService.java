
package com.filekit.backend.service;

import com.filekit.backend.dto.LoginRequest;
import com.filekit.backend.dto.RegisterRequest;
import com.filekit.backend.dto.UserProfileResponse;
import com.filekit.backend.entity.User;
import com.filekit.backend.repository.UserRepository;
import com.filekit.backend.security.JwtService;
import lombok.AllArgsConstructor;
import org.springframework.boot.webmvc.autoconfigure.WebMvcProperties;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@AllArgsConstructor
@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public void register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email is already registered");
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        userRepository.save(user);
    }

    public String login(LoginRequest request) throws IllegalAccessException {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("invalid email or password");
        }
        return jwtService.generateToken(user.getEmail());
    }
    public UserProfileResponse getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException(("User not found")));

        return  new UserProfileResponse(
                user.getId(), user.getName(), user.getEmail()
        );
    }
}
