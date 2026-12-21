package site.foodbridge.backend.donation.controller;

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
import site.foodbridge.backend.donation.dto.DonationFormDTO;
import site.foodbridge.backend.donation.dto.DonationResponseDTO;
import site.foodbridge.backend.donation.service.DonationService;

@RestController
@RequestMapping("/donations")
@RequiredArgsConstructor
public class DonationController {

    private final DonationService donationService;

    @PostMapping
    public ResponseEntity<DonationResponseDTO> register(
            @ModelAttribute @Validated({ Default.class, OnCreate.class }) DonationFormDTO form) {
        return ResponseEntity.status(HttpStatus.CREATED).body(donationService.register(form));
    }

    @GetMapping
    public List<DonationResponseDTO> findAll() {
        return donationService.findAll();
    }

    @GetMapping("/{id}")
    public DonationResponseDTO findById(@PathVariable UUID id) {
        return donationService.findById(id);
    }

    @GetMapping("/donor/{donorId}")
    public List<DonationResponseDTO> findByDonor(@PathVariable UUID donorId) {
        return donationService.findByDonor(donorId);
    }

    @GetMapping("/{id}/image")
    public ResponseEntity<Resource> getImage(@PathVariable UUID id) {
        StoredFile image = donationService.loadImage(id);
        return ResponseEntity.ok().contentType(image.mediaType()).body(image.resource());
    }

    @PutMapping("/{id}")
    public DonationResponseDTO update(@PathVariable UUID id, @ModelAttribute @Validated DonationFormDTO form) {
        return donationService.update(id, form);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        donationService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
