package site.foodbridge.food_bridge_backend.donor.dto;

import java.util.List;
import java.util.Map;

public record DonorMetricsDTO(
        double taxaSatisfacao,
        int totalOrganizacoesBeneficiadas,
        List<Map<String, Double>> porcentagemDoacoesPorCausa) {
}
