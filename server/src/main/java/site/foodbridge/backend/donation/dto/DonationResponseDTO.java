package site.foodbridge.backend.donation.dto;

import java.time.LocalDate;
import java.util.UUID;
import site.foodbridge.backend.donation.model.Donation;

public record DonationResponseDTO(
        UUID id,
        String title,
        LocalDate manufacturingDate,
        LocalDate expirationDate,
        Integer quantity,
        boolean available,
        UUID donorId,
        UUID organizationId) {

    public static DonationResponseDTO from(Donation donation) {
        return new DonationResponseDTO(
                donation.getId(),
                donation.getTitle(),
                donation.getManufacturingDate(),
                donation.getExpirationDate(),
                donation.getQuantity(),
                donation.isAvailable(),
                donation.getDonor().getId(),
                donation.getOrganization() != null ? donation.getOrganization().getId() : null);
    }
}
