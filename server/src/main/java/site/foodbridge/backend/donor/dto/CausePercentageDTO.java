package site.foodbridge.backend.donor.dto;

import site.foodbridge.backend.organization.model.Cause;

public record CausePercentageDTO(Cause cause, double percentage) {
}
