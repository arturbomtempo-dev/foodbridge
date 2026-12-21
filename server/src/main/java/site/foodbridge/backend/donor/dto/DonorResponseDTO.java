package site.foodbridge.backend.donor.dto;

import java.util.UUID;
import site.foodbridge.backend.donor.model.Donor;

public record DonorResponseDTO(
        UUID id,
        String companyName,
        String responsibleName,
        String cnpj,
        String phone,
        String email,
        String cep,
        String street,
        String complement,
        String neighborhood,
        String city) {

    public static DonorResponseDTO from(Donor donor) {
        return new DonorResponseDTO(
                donor.getId(),
                donor.getCompanyName(),
                donor.getResponsibleName(),
                donor.getCnpj(),
                donor.getPhone(),
                donor.getEmail(),
                donor.getCep(),
                donor.getStreet(),
                donor.getComplement(),
                donor.getNeighborhood(),
                donor.getCity());
    }
}
