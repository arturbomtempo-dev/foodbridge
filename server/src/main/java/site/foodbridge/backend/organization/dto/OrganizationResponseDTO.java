package site.foodbridge.backend.organization.dto;

import java.util.UUID;
import site.foodbridge.backend.organization.model.Cause;
import site.foodbridge.backend.organization.model.Organization;

public record OrganizationResponseDTO(
        UUID id,
        String organizationName,
        Cause cause,
        Integer foundingYear,
        String responsibleName,
        String cnpj,
        String phone,
        String email,
        String cep,
        String street,
        String complement,
        String neighborhood,
        String city) {

    public static OrganizationResponseDTO from(Organization organization) {
        return new OrganizationResponseDTO(
                organization.getId(),
                organization.getOrganizationName(),
                organization.getCause(),
                organization.getFoundingYear(),
                organization.getResponsibleName(),
                organization.getCnpj(),
                organization.getPhone(),
                organization.getEmail(),
                organization.getCep(),
                organization.getStreet(),
                organization.getComplement(),
                organization.getNeighborhood(),
                organization.getCity());
    }
}
