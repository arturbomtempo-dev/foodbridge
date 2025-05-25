package site.foodbridge.food_bridge_backend.donation_request.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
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
@RequiredArgsConstructor
public class DonationRequestController {

    private final DonationRequestService donationRequestService;

    @PostMapping
    public ResponseEntity<String> requestDonation(@RequestBody DrRequestDTO dto) {
        try {
            donationRequestService.requestDoation(dto);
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
}
