package site.foodbridge.food_bridge_backend.donor.dto;

import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record DonorRequestDTO(
                @NotBlank @Size(min = 2) String nomeEmpresa,
                @NotBlank @Size(min = 2) String nomeResponsavel,
                @NotBlank @Pattern(regexp = "\\d{14}") String cnpj,
                @NotBlank @Pattern(regexp = "\\d{10,11}") String telefone,
                @NotBlank @Email String email,
                MultipartFile logo,
                @NotBlank @Pattern(regexp = "\\d{8}") String cep,
                @NotBlank @Size(min = 5) String logradouro,
                String complemento,
                @NotBlank @Size(min = 3) String bairro,
                @NotBlank @Size(min = 3) String cidade,
                @NotBlank @Size(min = 8) String senha) {
}
