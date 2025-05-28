package site.foodbridge.food_bridge_backend.donation.dto;

import jakarta.validation.constraints.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.UUID;

public record DonationRequestDTO(
                @NotBlank @Size(min = 3) String tituloAnuncio,
                @NotNull @PastOrPresent LocalDate dataFabricacao,
                @NotNull LocalDate dataValidade,
                @NotNull @Min(1) int quantidade,
                MultipartFile imagem,
                @NotNull UUID idDoador,
                UUID idOrganizacao) {
}