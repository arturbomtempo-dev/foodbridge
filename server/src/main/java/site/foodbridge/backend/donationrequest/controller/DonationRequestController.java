package site.foodbridge.backend.donationrequest.controller;

import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import site.foodbridge.backend.donationrequest.dto.DonationRequestCreateDTO;
import site.foodbridge.backend.donationrequest.dto.DonationRequestResponseDTO;
import site.foodbridge.backend.donationrequest.service.DonationRequestService;

@RestController
@RequestMapping("/donation-requests")
@RequiredArgsConstructor
public class DonationRequestController {

    private final DonationRequestService donationRequestService;

    @PostMapping
    public ResponseEntity<DonationRequestResponseDTO> create(@RequestBody @Valid DonationRequestCreateDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(donationRequestService.create(dto));
    }

    @GetMapping
    public List<DonationRequestResponseDTO> findAll() {
        return donationRequestService.findAll();
    }

    @GetMapping("/donor/{donorId}")
    public List<DonationRequestResponseDTO> findByDonor(@PathVariable UUID donorId) {
        return donationRequestService.findByDonor(donorId);
    }

    @GetMapping("/organization/{organizationId}")
    public List<DonationRequestResponseDTO> findByOrganization(@PathVariable UUID organizationId) {
        return donationRequestService.findByOrganization(organizationId);
    }

    @PatchMapping("/{id}/accept")
    public ResponseEntity<Void> accept(@PathVariable UUID id) {
        donationRequestService.accept(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/reject")
    public ResponseEntity<Void> reject(@PathVariable UUID id) {
        donationRequestService.reject(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/cancel")
    public ResponseEntity<Void> cancel(@PathVariable UUID id) {
        donationRequestService.cancel(id);
        return ResponseEntity.noContent().build();
    }
}
