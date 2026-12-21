package site.foodbridge.backend.donation.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import java.util.UUID;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.format.annotation.DateTimeFormat.ISO;
import org.springframework.web.multipart.MultipartFile;
import site.foodbridge.backend.common.validation.OnCreate;

public record DonationFormDTO(
        @NotBlank @Size(min = 3, max = 255) String title,
        @NotNull @PastOrPresent @DateTimeFormat(iso = ISO.DATE) LocalDate manufacturingDate,
        @NotNull @DateTimeFormat(iso = ISO.DATE) LocalDate expirationDate,
        @NotNull @Min(1) Integer quantity,
        MultipartFile image,
        @NotNull(groups = OnCreate.class) UUID donorId) {
}
