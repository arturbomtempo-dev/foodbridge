package site.foodbridge.food_bridge_backend.donation.controller;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpHeaders;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartException;
import site.foodbridge.food_bridge_backend.donation.dto.DonationRequestDTO;
import site.foodbridge.food_bridge_backend.donation.dto.DonationResponseDTO;
import site.foodbridge.food_bridge_backend.donation.model.Donation;
import site.foodbridge.food_bridge_backend.donation.service.DonationService;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/doacoes")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class DonationController {

    private final DonationService donationService;

    @PostMapping
    public ResponseEntity<?> registerDonation(@ModelAttribute @Validated DonationRequestDTO donationDTO) {
        try {
            donationService.register(donationDTO);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body("Doação registrada com sucesso.");
        } catch (MultipartException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Arquivo de imagem inválido.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Falha ao registrar a doação. Erro: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<DonationResponseDTO>> getAllDonations() {
        return ResponseEntity.ok().body(donationService.getAllDonations());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DonationResponseDTO> getDonationById(@PathVariable UUID id) {
        return ResponseEntity.ok().body(donationService.getDonationById(id));
    }

    @GetMapping("/{id}/imagem")
    public ResponseEntity<?> getImagem(@PathVariable UUID id) {
        try {
            Donation donation = donationService.getDonationEntityById(id);
            String imagePath = donation.getUrlImagem();

            if (imagePath == null || imagePath.isBlank()) {
                return ResponseEntity.notFound().build();
            }

            Path path = Paths.get(imagePath);
            if (!Files.exists(path)) {
                return ResponseEntity.notFound().build();
            }

            UrlResource resource = new UrlResource(path.toUri());

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_TYPE, Files.probeContentType(path))
                    .body(resource);

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erro ao carregar imagem: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDonation(@PathVariable UUID id) {
        try {
            donationService.deleteDonationById(id);
            return ResponseEntity.ok().body("Doação excluída com sucesso.");
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erro ao deletar a imagem da doação: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Falha ao excluir a doação. Erro: " + e.getMessage());
        }
    }

    @GetMapping("/doador/{donorId}")
    public ResponseEntity<List<DonationResponseDTO>> listDonationsByDonor(@PathVariable UUID donorId) {
        List<DonationResponseDTO> donations = donationService.getDonationsByDonor(donorId);
        return ResponseEntity.ok(donations);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateDonationById(@PathVariable UUID id,
            @ModelAttribute @Validated DonationRequestDTO requestDTO) {
        try {
            donationService.updateDonationById(id, requestDTO);
            return ResponseEntity.ok().body("Doação atualizada com sucesso.");
        } catch (MultipartException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Arquivo de imagem inválido.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Falha ao atualizar a doação. Erro: " + e.getMessage());
        }
    }
}
