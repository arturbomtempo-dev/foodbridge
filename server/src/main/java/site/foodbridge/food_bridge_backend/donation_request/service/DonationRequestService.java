package site.foodbridge.food_bridge_backend.donation_request.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.donation.model.Donation;
import site.foodbridge.food_bridge_backend.donation.repository.DonationRepository;
import site.foodbridge.food_bridge_backend.donation_request.dto.DrRequestDTO;
import site.foodbridge.food_bridge_backend.donation_request.dto.DrResponseDTO;
import site.foodbridge.food_bridge_backend.donation_request.model.DonationRequest;
import site.foodbridge.food_bridge_backend.donation_request.repository.DonationRequestRepository;
import site.foodbridge.food_bridge_backend.organization.model.Organization;
import site.foodbridge.food_bridge_backend.organization.repository.OrganizationRepository;

@Service
@RequiredArgsConstructor
public class DonationRequestService {

    private final DonationRequestRepository donationRequestRepository;
    private final DonationRepository donationRepository;
    private final OrganizationRepository organizationRepository;

    public void requestDoation(DrRequestDTO dto) {
        Donation donation = donationRepository.findById(dto.idDoacao())
                .orElseThrow(() -> new RuntimeException("Doação não encontrada."));

        if (!donation.isDisponivel()) {
            throw new RuntimeException("Doação não está indisponível para solicitação.");
        }

        Organization organization = organizationRepository.findById(dto.idOrganizacao())
                .orElseThrow(() -> new RuntimeException("Organização não encontrada."));

        donation.setDisponivel(false);
        donation.setOrganizacao(organization);
        donationRepository.save(donation);

        DonationRequest donationRequest = new DonationRequest();
        donationRequest.setDoacao(donation);
        donationRequest.setStatus("Em análise");
        donationRequest.setDataHoraSolicitacao(LocalDateTime.now());

        donationRequestRepository.save(donationRequest);
    }

    public List<DrResponseDTO> getAllDonationRequests() {
        return donationRequestRepository.findAll().stream()
                .map(DrResponseDTO::new)
                .toList();
    }

    public List<DrResponseDTO> getDonationRequestsByDonorId(UUID donorId) {
        return donationRequestRepository.findAll().stream()
                .filter(request -> request.getDoacao().getDoador().getId().equals(donorId))
                .map(DrResponseDTO::new)
                .toList();
    }

    public List<DrResponseDTO> getDonationRequestsByOrganizationId(UUID organizationId) {
        return donationRequestRepository.findAll().stream()
                .filter(request -> request.getDoacao().getOrganizacao() != null
                        && request.getDoacao().getOrganizacao().getId().equals(organizationId))
                .map(DrResponseDTO::new)
                .toList();
    }

}