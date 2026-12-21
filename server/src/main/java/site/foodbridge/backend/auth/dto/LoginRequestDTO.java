package site.foodbridge.backend.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import site.foodbridge.backend.auth.model.AccountType;

public record LoginRequestDTO(
        @NotBlank @Email String email,
        @NotBlank String password,
        @NotNull AccountType type) {
}
