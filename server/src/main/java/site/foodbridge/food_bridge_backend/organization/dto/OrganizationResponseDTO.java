package site.foodbridge.food_bridge_backend.organization.dto;

import java.util.UUID;

import jakarta.validation.constraints.Email;
import site.foodbridge.food_bridge_backend.organization.model.Organization;

public record OrganizationResponseDTO(
        UUID id,
        String nomeOrganizacao,
        String causa,
        int anoFundacao,
        String nomeResponsavel,
        String cnpj,
        String telefone,
        @Email String email,
        String urlLogo,
        String cep,
        String logradouro,
        String complemento,
        String bairro,
        String cidade) {

    public OrganizationResponseDTO(Organization organization) {
        this(
                organization.getId(),
                organization.getNomeOrganizacao(),
                organization.getCausa(),
                organization.getAnoFundacao(),
                organization.getNomeResponsavel(),
                organization.getCnpj(),
                organization.getTelefone(),
                organization.getEmail(),
                organization.getUrlLogo(),
                organization.getCep(),
                organization.getLogradouro(),
                organization.getComplemento(),
                organization.getBairro(),
                organization.getCidade());
    }
}
