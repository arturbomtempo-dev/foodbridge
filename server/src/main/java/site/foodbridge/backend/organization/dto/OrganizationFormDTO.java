package site.foodbridge.backend.organization.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import org.springframework.web.multipart.MultipartFile;
import site.foodbridge.backend.common.dto.CompanyFormDTO;
import site.foodbridge.backend.common.validation.OnCreate;
import site.foodbridge.backend.organization.model.Cause;

public record OrganizationFormDTO(
        @NotBlank @Size(min = 2, max = 100) String organizationName,
        @NotNull @Min(1500) @Max(9999) Integer foundingYear,
        @NotNull Cause cause,
        @NotBlank @Size(min = 2, max = 100) String responsibleName,
        @NotBlank @Pattern(regexp = "\\d{14}") String cnpj,
        @NotBlank @Pattern(regexp = "\\d{10,11}") String phone,
        @NotBlank @Email @Size(max = 100) String email,
        MultipartFile logo,
        @NotBlank @Pattern(regexp = "\\d{8}") String cep,
        @NotBlank @Size(min = 5, max = 100) String street,
        String complement,
        @NotBlank @Size(min = 3, max = 50) String neighborhood,
        @NotBlank @Size(min = 3, max = 50) String city,
        @NotBlank(groups = OnCreate.class) @Pattern(regexp = "^$|.{8,}") String password) implements CompanyFormDTO {
}
