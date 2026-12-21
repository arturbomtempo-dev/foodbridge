package site.foodbridge.backend.donationrequest.dto;

import jakarta.validation.constraints.NotNull;
import java.util.UUID;

public record DonationRequestCreateDTO(@NotNull UUID donationId, @NotNull UUID organizationId) {
}
