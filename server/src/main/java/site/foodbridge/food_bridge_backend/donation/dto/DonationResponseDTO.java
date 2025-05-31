package site.foodbridge.food_bridge_backend.donation.dto;

import site.foodbridge.food_bridge_backend.donation.model.Donation;

import java.time.LocalDate;
import java.util.UUID;

public record DonationResponseDTO(
        UUID id,
        String tituloAnuncio,
        LocalDate dataFabricacao,
        LocalDate dataValidade,
        int quantidade,
        String urlImagem,
        boolean disponivel,
        UUID idDoador,
        UUID idOrganizacao) {
    public DonationResponseDTO(Donation donation) {
        this(
                donation.getId(),
                donation.getTituloAnuncio(),
                donation.getDataFabricacao(),
                donation.getDataValidade(),
                donation.getQuantidade(),
                donation.getUrlImagem(),
                donation.isDisponivel(),
                donation.getDoador().getId(),
                donation.getOrganizacao() != null ? donation.getOrganizacao().getId() : null);
    }
}
