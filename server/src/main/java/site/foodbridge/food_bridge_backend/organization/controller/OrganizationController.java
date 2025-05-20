package site.foodbridge.food_bridge_backend.organization.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartException;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.organization.dto.OrganizationRequestDTO;
import site.foodbridge.food_bridge_backend.organization.dto.OrganizationResponseDTO;
import site.foodbridge.food_bridge_backend.organization.service.OrganizationService;

@RestController
@RequestMapping("/organizacoes")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class OrganizationController {

    private final OrganizationService organizationService;

    @PostMapping
    public ResponseEntity<?> registerOrganization(@ModelAttribute @Validated OrganizationRequestDTO organizationDTO) {
        try {
            organizationService.register(organizationDTO);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body("Organização registrada com sucesso.");
        } catch (MultipartException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Arquivo de logo inválido.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Falha ao registrar o organização. Erro: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<OrganizationResponseDTO>> getAllOrganizations() {
        return ResponseEntity.ok().body(organizationService.getAllOrganizations());
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrganizationResponseDTO> getOrganizationById(@PathVariable UUID id) {
        return ResponseEntity.ok().body(organizationService.getOrganizationById(id));
    }
}
