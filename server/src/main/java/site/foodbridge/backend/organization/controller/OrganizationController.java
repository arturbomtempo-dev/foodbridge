package site.foodbridge.backend.organization.controller;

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
import site.foodbridge.backend.organization.dto.OrganizationFormDTO;
import site.foodbridge.backend.organization.dto.OrganizationResponseDTO;
import site.foodbridge.backend.organization.service.OrganizationService;

@RestController
@RequestMapping("/organizations")
@RequiredArgsConstructor
public class OrganizationController {

    private final OrganizationService organizationService;

    @PostMapping
    public ResponseEntity<OrganizationResponseDTO> register(
            @ModelAttribute @Validated({ Default.class, OnCreate.class }) OrganizationFormDTO form) {
        return ResponseEntity.status(HttpStatus.CREATED).body(organizationService.register(form));
    }

    @GetMapping
    public List<OrganizationResponseDTO> findAll() {
        return organizationService.findAll();
    }

    @GetMapping("/{id}")
    public OrganizationResponseDTO findById(@PathVariable UUID id) {
        return organizationService.findById(id);
    }

    @GetMapping("/email/{email}")
    public OrganizationResponseDTO findByEmail(@PathVariable String email) {
        return organizationService.findByEmail(email);
    }

    @GetMapping("/{id}/logo")
    public ResponseEntity<Resource> getLogo(@PathVariable UUID id) {
        StoredFile logo = organizationService.loadLogo(id);
        return ResponseEntity.ok().contentType(logo.mediaType()).body(logo.resource());
    }

    @PutMapping("/{id}")
    public OrganizationResponseDTO update(@PathVariable UUID id, @ModelAttribute @Validated OrganizationFormDTO form) {
        return organizationService.update(id, form);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        organizationService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
