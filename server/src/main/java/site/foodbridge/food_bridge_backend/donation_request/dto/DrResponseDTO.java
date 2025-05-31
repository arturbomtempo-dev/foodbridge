package site.foodbridge.food_bridge_backend.donation_request.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import site.foodbridge.food_bridge_backend.donation_request.model.DonationRequest;

public record DrResponseDTO(
        UUID id,
        UUID idDoacao,
        UUID idDoador,
        UUID idOrganizacao,
        String status,
        LocalDateTime dataHoraSolicitacao) {
    public DrResponseDTO(DonationRequest donationRequest) {
        this(
                donationRequest.getId(),
                donationRequest.getDoacao() != null ? donationRequest.getDoacao().getId() : null,
                donationRequest.getDoador().getId(),
                donationRequest.getOrganizacao() != null ? donationRequest.getOrganizacao().getId() : null,
                donationRequest.getStatus(),
                donationRequest.getDataHoraSolicitacao());
    }
}
