package site.foodbridge.food_bridge_backend.donation_request.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.donation_request.dto.DrRequestDTO;
import site.foodbridge.food_bridge_backend.donation_request.dto.DrResponseDTO;
import site.foodbridge.food_bridge_backend.donation_request.service.DonationRequestService;

@RestController
@RequestMapping("/solicitacoes")
@CrossOrigin(origins = "", allowedHeaders = "")
@RequiredArgsConstructor
public class DonationRequestController {

    private final DonationRequestService donationRequestService;

    @PostMapping
    public ResponseEntity<String> requestDonation(@RequestBody DrRequestDTO dto) {
        try {
            donationRequestService.requestDonation(dto);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body("Solicitação registrada com sucesso.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Falha ao registrar a solicitação. Erro: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<DrResponseDTO>> getAllDonations() {
        return ResponseEntity.ok().body(donationRequestService.getAllDonationRequests());
    }

    @GetMapping("/doador/{donorId}")
    public ResponseEntity<List<DrResponseDTO>> getDonationRequestsByDonorId(@PathVariable UUID donorId) {
        try {
            List<DrResponseDTO> requests = donationRequestService.getDonationRequestsByDonorId(donorId);
            return ResponseEntity.ok().body(requests);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/organizacao/{organizationId}")
    public ResponseEntity<List<DrResponseDTO>> getDonationRequestsByOrganizationId(@PathVariable UUID organizationId) {
        try {
            List<DrResponseDTO> requests = donationRequestService.getDonationRequestsByOrganizationId(organizationId);
            return ResponseEntity.ok().body(requests);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PatchMapping("/{idSolicitacao}/aceitar")
    public ResponseEntity<String> acceptDonationRequest(@PathVariable UUID idSolicitacao) {
        try {
            donationRequestService.acceptRequest(idSolicitacao);
            return ResponseEntity.ok("Solicitação aceita com sucesso.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erro ao aceitar a solicitação. Detalhes: " + e.getMessage());
        }
    }

    @PatchMapping("/{idSolicitacao}/negar")
    public ResponseEntity<String> rejectDonationRequest(@PathVariable UUID idSolicitacao) {
        try {
            donationRequestService.rejectRequest(idSolicitacao);// ATENCAO
            return ResponseEntity.ok("Solicitação negada com sucesso.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erro ao negar a solicitação. Detalhes: " + e.getMessage());
        }
    }

    @PatchMapping("/{idSolicitacao}/cancelar")
    public ResponseEntity<String> cancelDonationRequest(@PathVariable UUID idSolicitacao) {
        try {
            donationRequestService.cancelRequest(idSolicitacao);// ATENCAO
            return ResponseEntity.ok("Solicitação cancelada com sucesso.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erro ao cancelar a solicitação. Detalhes: " + e.getMessage());
        }
    }
}
