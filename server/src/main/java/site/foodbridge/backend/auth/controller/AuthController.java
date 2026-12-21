package site.foodbridge.backend.auth.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import site.foodbridge.backend.auth.dto.LoginRequestDTO;
import site.foodbridge.backend.auth.dto.LoginResponseDTO;
import site.foodbridge.backend.auth.dto.PasswordResetRequestDTO;
import site.foodbridge.backend.auth.service.LoginService;
import site.foodbridge.backend.auth.service.PasswordResetService;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final LoginService loginService;
    private final PasswordResetService passwordResetService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@RequestBody @Valid LoginRequestDTO request) {
        return ResponseEntity.ok(loginService.login(request));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Void> resetPassword(@RequestBody @Valid PasswordResetRequestDTO request) {
        passwordResetService.resetPassword(request.email());
        return ResponseEntity.noContent().build();
    }
}
