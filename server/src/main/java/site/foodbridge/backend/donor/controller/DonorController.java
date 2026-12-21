package site.foodbridge.backend.donor.controller;

import jakarta.validation.groups.Default;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import site.foodbridge.backend.common.storage.StoredFile;
import site.foodbridge.backend.common.validation.OnCreate;
import site.foodbridge.backend.donor.dto.DonorFormDTO;
import site.foodbridge.backend.donor.dto.DonorMetricsDTO;
import site.foodbridge.backend.donor.dto.DonorResponseDTO;
import site.foodbridge.backend.donor.service.DonorMetricsService;
import site.foodbridge.backend.donor.service.DonorService;

@RestController
@RequestMapping("/donors")
@RequiredArgsConstructor
public class DonorController {

    private final DonorService donorService;
    private final DonorMetricsService donorMetricsService;

    @PostMapping
    public ResponseEntity<DonorResponseDTO> register(
            @ModelAttribute @Validated({ Default.class, OnCreate.class }) DonorFormDTO form) {
        return ResponseEntity.status(HttpStatus.CREATED).body(donorService.register(form));
    }

    @GetMapping
    public List<DonorResponseDTO> findAll() {
        return donorService.findAll();
    }

    @GetMapping("/{id}")
    public DonorResponseDTO findById(@PathVariable UUID id) {
        return donorService.findById(id);
    }

    @GetMapping("/email/{email}")
    public DonorResponseDTO findByEmail(@PathVariable String email) {
        return donorService.findByEmail(email);
    }

    @GetMapping("/{id}/logo")
    public ResponseEntity<Resource> getLogo(@PathVariable UUID id) {
        StoredFile logo = donorService.loadLogo(id);
        return ResponseEntity.ok().contentType(logo.mediaType()).body(logo.resource());
    }

    @GetMapping("/{id}/metrics")
    public DonorMetricsDTO getMetrics(@PathVariable UUID id) {
        return donorMetricsService.getMetrics(id);
    }

    @PutMapping("/{id}")
    public DonorResponseDTO update(@PathVariable UUID id, @ModelAttribute @Validated DonorFormDTO form) {
        return donorService.update(id, form);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        donorService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
