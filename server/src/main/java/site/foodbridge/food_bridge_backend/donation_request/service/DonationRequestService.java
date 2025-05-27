package site.foodbridge.food_bridge_backend.donation_request.service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.common.email.service.EmailService;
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
    private final EmailService emailService;

    public void requestDonation(DrRequestDTO dto) {
        Donation donation = donationRepository.findById(dto.idDoacao())
                .orElseThrow(() -> new RuntimeException("Doação não encontrada."));

        if (!donation.isDisponivel()) {
            throw new RuntimeException("Doação não está disponível para solicitação.");
        }

        Organization organization = organizationRepository.findById(dto.idOrganizacao())
                .orElseThrow(() -> new RuntimeException("Organização não encontrada."));

        donation.setDisponivel(false);
        donation.setOrganizacao(organization);
        donationRepository.save(donation);

        DonationRequest donationRequest = new DonationRequest();

        donationRequest.setDoacao(donation);
        donationRequest.setOrganizacao(organization);
        donationRequest.setDoador(donation.getDoador());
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

    public void acceptRequest(UUID idSolicitacao) {
        DonationRequest request = donationRequestRepository.findById(idSolicitacao)
                .orElseThrow(() -> new RuntimeException("Solicitação não encontrada."));

        Donation donation = request.getDoacao();

        if (donation == null || donation.getOrganizacao() == null) {
            throw new RuntimeException("Doação ainda não está vinculada a uma organização.");
        }

        if (!"Em análise".equalsIgnoreCase(request.getStatus())) {
            throw new RuntimeException("Solicitação já foi processada.");
        }

        request.setStatus("Aceita");
        donationRequestRepository.save(request);

        String emailOrganizacao = donation.getOrganizacao().getEmail();
        String nomeDoador = donation.getDoador().getNomeEmpresa();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy");

        String detalhesDoacao = String.format(
                "Produto: %s\nValidade: %s\nQuantidade: %d",
                donation.getTituloAnuncio(),
                donation.getDataValidade().format(formatter),
                donation.getQuantidade());

        emailService.sendDonationAcceptedEmail(emailOrganizacao, nomeDoador, detalhesDoacao);
    }

    public void rejectRequest(UUID idSolicitacao) {
        DonationRequest request = donationRequestRepository.findById(idSolicitacao)
                .orElseThrow(() -> new RuntimeException("Solicitação não encontrada."));

        Donation donation = request.getDoacao();

        if (donation == null || donation.getOrganizacao() == null) {
            throw new RuntimeException("Doação não vinculada a uma organização.");
        }

        String emailOrganizacao = donation.getOrganizacao().getEmail();
        String nomeOrganizacao = donation.getOrganizacao().getNomeOrganizacao();
        String nomeDoador = donation.getDoador().getNomeEmpresa();

        donation.setDisponivel(true);
        donation.setOrganizacao(null);
        donationRepository.save(donation);

        donationRequestRepository.deleteById(idSolicitacao);

        emailService.sendDonationRejectedEmail(emailOrganizacao, nomeOrganizacao, nomeDoador);
    }

    public void cancelRequest(UUID idSolicitacao) {
        DonationRequest request = donationRequestRepository.findById(idSolicitacao)
                .orElseThrow(() -> new RuntimeException("Solicitação não encontrada."));

        Donation donation = request.getDoacao();

        if (donation == null || donation.getOrganizacao() == null) {
            throw new RuntimeException("Doação não vinculada a uma organização.");
        }

        donation.setDisponivel(true);
        donation.setOrganizacao(null);
        donationRepository.save(donation);

        donationRequestRepository.deleteById(idSolicitacao);
    }
}