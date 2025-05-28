package site.foodbridge.food_bridge_backend.donation_request.dto;

import java.util.UUID;
import jakarta.validation.constraints.NotNull;

public record DrRequestDTO(
                @NotNull UUID idDoacao,
                @NotNull UUID idOrganizacao) {
}