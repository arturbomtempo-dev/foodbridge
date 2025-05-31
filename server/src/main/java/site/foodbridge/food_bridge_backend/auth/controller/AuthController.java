package site.foodbridge.food_bridge_backend.auth.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.auth.dto.LoginRequestDTO;
import site.foodbridge.food_bridge_backend.auth.dto.LoginResponseDTO;
import site.foodbridge.food_bridge_backend.auth.dto.PasswordResetRequestDTO;
import site.foodbridge.food_bridge_backend.auth.service.LoginService;
import site.foodbridge.food_bridge_backend.auth.service.PasswordResetService;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequiredArgsConstructor
public class AuthController {

    private final LoginService loginService;
    private final PasswordResetService passwordResetService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDTO body) {
        try {
            LoginResponseDTO response = loginService.login(body);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(e.getMessage());
        }
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody PasswordResetRequestDTO request) {
        boolean success = passwordResetService.resetPassword(request.email());

        if (success) {
            return ResponseEntity.ok("Senha redefinida e enviada por e-mail.");
        } else {
            return ResponseEntity.badRequest().body("E-mail não encontrado.");
        }
    }
}
