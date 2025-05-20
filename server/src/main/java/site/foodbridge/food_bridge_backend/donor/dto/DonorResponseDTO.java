package site.foodbridge.food_bridge_backend.donor.dto;

import java.util.UUID;

import jakarta.validation.constraints.Email;
import site.foodbridge.food_bridge_backend.donor.model.Donor;

public record DonorResponseDTO(
        UUID id,
        String nomeEmpresa,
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

    public DonorResponseDTO(Donor donor) {
        this(
                donor.getId(),
                donor.getNomeEmpresa(),
                donor.getNomeResponsavel(),
                donor.getCnpj(),
                donor.getTelefone(),
                donor.getEmail(),
                donor.getUrlLogo(),
                donor.getCep(),
                donor.getLogradouro(),
                donor.getComplemento(),
                donor.getBairro(),
                donor.getCidade());
    }
}