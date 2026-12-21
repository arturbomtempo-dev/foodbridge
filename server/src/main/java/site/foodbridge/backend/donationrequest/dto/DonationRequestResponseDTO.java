package site.foodbridge.backend.donationrequest.dto;

import java.time.LocalDateTime;
import java.util.UUID;
import site.foodbridge.backend.donationrequest.model.DonationRequest;
import site.foodbridge.backend.donationrequest.model.DonationRequestStatus;

public record DonationRequestResponseDTO(
        UUID id,
        UUID donationId,
        UUID donorId,
        UUID organizationId,
        DonationRequestStatus status,
        LocalDateTime requestedAt) {

    public static DonationRequestResponseDTO from(DonationRequest request) {
        return new DonationRequestResponseDTO(
                request.getId(),
                request.getDonation() != null ? request.getDonation().getId() : null,
                request.getDonor().getId(),
                request.getOrganization() != null ? request.getOrganization().getId() : null,
                request.getStatus(),
                request.getRequestedAt());
    }
}
