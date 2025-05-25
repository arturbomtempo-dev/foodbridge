package site.foodbridge.food_bridge_backend.donation_request.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import site.foodbridge.food_bridge_backend.donation_request.model.DonationRequest;

public record DrResponseDTO(
        UUID id,
        UUID idDoacao,
        String status,
        LocalDateTime dataHoraSolicitacao) {
    public DrResponseDTO(DonationRequest donationRequest) {
        this(
                donationRequest.getId(),
                donationRequest.getDoacao().getId(),
                donationRequest.getStatus(),
                donationRequest.getDataHoraSolicitacao());
    }
}