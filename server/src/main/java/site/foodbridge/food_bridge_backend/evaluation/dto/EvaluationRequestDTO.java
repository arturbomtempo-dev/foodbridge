package site.foodbridge.food_bridge_backend.evaluation.dto;

import java.util.UUID;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record EvaluationRequestDTO(
        @NotNull UUID idDoador,
        @NotNull UUID idOrganizacao,
        @NotNull UUID idDoacao,
        @Min(1) @Max(5) int nota,
        String feedback
) {
}
