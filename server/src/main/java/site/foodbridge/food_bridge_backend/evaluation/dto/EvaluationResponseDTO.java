package site.foodbridge.food_bridge_backend.evaluation.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import site.foodbridge.food_bridge_backend.evaluation.model.Evaluation;

public record EvaluationResponseDTO(
        UUID id,
        UUID idDoador,
        UUID idOrganizacao,
        int nota,
        String feedback,
        LocalDateTime dataHora) {
    public EvaluationResponseDTO(Evaluation evaluation) {
        this(
                evaluation.getId(),
                evaluation.getDoador().getId(),
                evaluation.getOrganizacao().getId(),
                evaluation.getNota(),
                evaluation.getFeedback(),
                evaluation.getDataHoraAvaliacao());
    }
}
