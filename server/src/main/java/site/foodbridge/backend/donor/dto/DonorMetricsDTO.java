package site.foodbridge.backend.donor.dto;

import java.util.List;

public record DonorMetricsDTO(
        double satisfactionRate,
        long benefitedOrganizations,
        List<CausePercentageDTO> causePercentages) {
}
