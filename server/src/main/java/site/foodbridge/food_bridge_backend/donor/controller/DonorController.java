package site.foodbridge.food_bridge_backend.donor.controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartException;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.donor.dto.DonorResponseDTO;
import site.foodbridge.food_bridge_backend.donor.model.Donor;
import site.foodbridge.food_bridge_backend.donor.dto.DonorRequestDTO;
import site.foodbridge.food_bridge_backend.donor.service.DonorService;
import site.foodbridge.food_bridge_backend.donor.dto.DonorMetricsDTO;

@RestController
@RequestMapping("/doadores")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class DonorController {

    private final DonorService donorService;

    @PostMapping
    public ResponseEntity<?> registerDonor(@ModelAttribute @Validated DonorRequestDTO donorDTO) {
        try {
            donorService.register(donorDTO);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body("Doador registrado com sucesso.");
        } catch (MultipartException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Arquivo de logo inválido.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Falha ao registrar o doador. Erro: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<DonorResponseDTO>> getAllDonors() {
        return ResponseEntity.ok().body(donorService.getAllDonors());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DonorResponseDTO> getDonorById(@PathVariable UUID id) {
        return ResponseEntity.ok().body(donorService.getDonorById(id));
    }

    @GetMapping("/{email}/email")
    public ResponseEntity<DonorResponseDTO> getDonorByEmail(@PathVariable String email) {
        return ResponseEntity.ok().body(donorService.getDonorByEmail(email));
    }

    @GetMapping("/{id}/logo")
    public ResponseEntity<byte[]> getLogo(@PathVariable UUID id) {
        Donor donor = donorService.getDonorEntityById(id);
        String logoPath = donor.getUrlLogo();

        if (logoPath != null) {
            try {
                byte[] imageBytes = Files.readAllBytes(Paths.get(logoPath));
                return ResponseEntity.ok()
                        .header(HttpHeaders.CONTENT_TYPE, "image/jpeg")
                        .body(imageBytes);
            } catch (IOException e) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
            }
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateDonorById(@PathVariable("id") UUID id,
            @ModelAttribute @Validated DonorRequestDTO donorRequestDTO) {
        try {
            donorService.updateDonorById(id, donorRequestDTO);
            return ResponseEntity.ok().body("Doador atualizado com sucesso.");
        } catch (MultipartException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Arquivo de logo inválido.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Falha ao atualizar o doador. Erro: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public void deleteDonor(@PathVariable UUID id) {
        try {
            Donor donor = donorService.getDonorEntityById(id);
            String logoPath = donor.getUrlLogo();
            if (logoPath != null) {
                Files.deleteIfExists(Paths.get(logoPath));
            }
        } catch (IOException e) {
            throw new RuntimeException("Erro ao deletar o logo do doador: " + e.getMessage());
        }
        donorService.deleteDonorById(id);
    }

    @GetMapping("/{id}/metricas")
    public ResponseEntity<DonorMetricsDTO> getDonorMetrics(@PathVariable UUID id) {
        try {
            DonorMetricsDTO metrics = donorService.getMetricsForDonor(id);
            return ResponseEntity.ok(metrics);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(null);
        }
    }
}
