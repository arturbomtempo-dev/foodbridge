package site.foodbridge.backend.donationrequest.service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.foodbridge.backend.common.email.EmailService;
import site.foodbridge.backend.common.exception.BusinessException;
import site.foodbridge.backend.common.exception.ResourceNotFoundException;
import site.foodbridge.backend.donation.model.Donation;
import site.foodbridge.backend.donation.repository.DonationRepository;
import site.foodbridge.backend.donationrequest.dto.DonationRequestCreateDTO;
import site.foodbridge.backend.donationrequest.dto.DonationRequestResponseDTO;
import site.foodbridge.backend.donationrequest.model.DonationRequest;
import site.foodbridge.backend.donationrequest.model.DonationRequestStatus;
import site.foodbridge.backend.donationrequest.repository.DonationRequestRepository;
import site.foodbridge.backend.organization.model.Organization;
import site.foodbridge.backend.organization.repository.OrganizationRepository;

@Service
@RequiredArgsConstructor
public class DonationRequestService {

    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("dd/MM/yyyy");

    private final DonationRequestRepository donationRequestRepository;
    private final DonationRepository donationRepository;
    private final OrganizationRepository organizationRepository;
    private final EmailService emailService;

    @Transactional
    public DonationRequestResponseDTO create(DonationRequestCreateDTO dto) {
        Donation donation = donationRepository.findById(dto.donationId())
                .orElseThrow(() -> new ResourceNotFoundException("Doação não encontrada."));

        if (!donation.isAvailable()) {
            throw new BusinessException("Doação não está disponível para solicitação.");
        }

        Organization organization = organizationRepository.findById(dto.organizationId())
                .orElseThrow(() -> new ResourceNotFoundException("Organização não encontrada."));

        donation.setAvailable(false);
        donation.setOrganization(organization);

        DonationRequest request = new DonationRequest();
        request.setDonation(donation);
        request.setDonor(donation.getDonor());
        request.setOrganization(organization);
        request.setStatus(DonationRequestStatus.PENDING);
        request.setRequestedAt(LocalDateTime.now());

        DonationRequest savedRequest = donationRequestRepository.save(request);
        emailService.send(organization.getEmail(), "Solicitação de Doação Enviada - FoodBridge",
                requestSentEmail(organization, donation));
        return DonationRequestResponseDTO.from(savedRequest);
    }

    @Transactional(readOnly = true)
    public List<DonationRequestResponseDTO> findAll() {
        return donationRequestRepository.findAll().stream().map(DonationRequestResponseDTO::from).toList();
    }

    @Transactional(readOnly = true)
    public List<DonationRequestResponseDTO> findByDonor(UUID donorId) {
        return donationRequestRepository.findByDonorIdOrderByRequestedAtDesc(donorId).stream()
                .map(DonationRequestResponseDTO::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<DonationRequestResponseDTO> findByOrganization(UUID organizationId) {
        return donationRequestRepository.findByOrganizationIdOrderByRequestedAtDesc(organizationId).stream()
                .map(DonationRequestResponseDTO::from)
                .toList();
    }

    @Transactional
    public void accept(UUID id) {
        DonationRequest request = getPendingRequest(id);
        Organization organization = request.getOrganization();
        Donation donation = request.getDonation();

        request.setStatus(DonationRequestStatus.ACCEPTED);
        emailService.send(organization.getEmail(), "Solicitação de Doação Aceita",
                requestAcceptedEmail(request, organization, donation));
    }

    @Transactional
    public void reject(UUID id) {
        DonationRequest request = getPendingRequest(id);
        Organization organization = request.getOrganization();

        releaseDonation(request);
        request.setStatus(DonationRequestStatus.REJECTED);
        emailService.send(organization.getEmail(), "Solicitação de Doação Rejeitada",
                requestRejectedEmail(request, organization));
    }

    @Transactional
    public void cancel(UUID id) {
        DonationRequest request = getPendingRequest(id);

        releaseDonation(request);
        request.setStatus(DonationRequestStatus.CANCELED);
    }

    private DonationRequest getPendingRequest(UUID id) {
        DonationRequest request = donationRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Solicitação não encontrada."));

        if (request.getStatus() != DonationRequestStatus.PENDING) {
            throw new BusinessException("Solicitação já foi processada.");
        }

        if (request.getDonation() == null || request.getOrganization() == null) {
            throw new BusinessException("Solicitação não está vinculada a uma doação e organização.");
        }

        return request;
    }

    private void releaseDonation(DonationRequest request) {
        Donation donation = request.getDonation();
        donation.setAvailable(true);
        donation.setOrganization(null);
    }

    private String requestSentEmail(Organization organization, Donation donation) {
        return """
                Olá %s,

                Sua solicitação para a doação "%s" foi enviada com sucesso e está em análise pelo doador %s.

                Fique atento à plataforma para acompanhar o status da solicitação. Caso seja aprovada, você receberá uma notificação com as próximas instruções.

                Agradecemos pelo seu compromisso com a causa.

                Atenciosamente,
                Equipe FoodBridge.
                """.formatted(
                organization.getOrganizationName(),
                donation.getTitle(),
                donation.getDonor().getResponsibleName());
    }

    private String requestAcceptedEmail(DonationRequest request, Organization organization, Donation donation) {
        return """
                Olá %s!

                Sua solicitação de doação foi aceita pelo doador %s.

                Detalhes da doação:
                Produto: %s
                Validade: %s
                Quantidade: %d

                Por favor, entre em contato com o doador para agendar a retirada do item.

                Atenciosamente,
                Equipe FoodBridge.
                """.formatted(
                organization.getOrganizationName(),
                request.getDonor().getCompanyName(),
                donation.getTitle(),
                donation.getExpirationDate().format(DATE_FORMATTER),
                donation.getQuantity());
    }

    private String requestRejectedEmail(DonationRequest request, Organization organization) {
        return """
                Olá %s,

                Infelizmente, sua solicitação de doação foi rejeitada pelo doador %s.

                A doação voltará a ficar disponível para outras organizações interessadas.

                Agradecemos sua compreensão.

                Atenciosamente,
                Equipe FoodBridge.
                """.formatted(organization.getOrganizationName(), request.getDonor().getCompanyName());
    }
}
