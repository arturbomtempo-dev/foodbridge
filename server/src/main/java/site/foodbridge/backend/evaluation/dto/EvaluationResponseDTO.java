package site.foodbridge.backend.evaluation.dto;

import java.time.LocalDateTime;
import java.util.UUID;
import site.foodbridge.backend.evaluation.model.Evaluation;

public record EvaluationResponseDTO(
        UUID id,
        UUID donorId,
        UUID organizationId,
        String organizationName,
        Integer rating,
        String feedback,
        LocalDateTime createdAt) {

    public static EvaluationResponseDTO from(Evaluation evaluation) {
        return new EvaluationResponseDTO(
                evaluation.getId(),
                evaluation.getDonor().getId(),
                evaluation.getOrganization().getId(),
                evaluation.getOrganization().getOrganizationName(),
                evaluation.getRating(),
                evaluation.getFeedback(),
                evaluation.getCreatedAt());
    }
}
