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

        String subject = "Solicitação de Doação Enviada - FoodBridge";

        String corpo = String.format(
                """
                        Olá %s,

                        Sua solicitação para a doação "%s" foi enviada com sucesso e está em análise pelo doador %s.

                        Fique atento à plataforma para acompanhar o status da solicitação. Caso seja aprovada, você receberá uma notificação com as próximas instruções.

                        Agradecemos pelo seu compromisso com a causa.

                        Atenciosamente,
                        Equipe FoodBridge.
                        """,
                organization.getNomeOrganizacao(), donation.getTituloAnuncio(),
                donation.getDoador().getNomeResponsavel());

        emailService.sendEmail(organization.getEmail(), subject, corpo);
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

        if (request.getOrganizacao() == null) {
            throw new RuntimeException("Solicitação não possui organização vinculada.");
        }

        if (!"Em análise".equalsIgnoreCase(request.getStatus())) {
            throw new RuntimeException("Solicitação já foi processada.");
        }

        request.setStatus("Aceita");
        donationRequestRepository.save(request);

        String emailOrganizacao = request.getOrganizacao().getEmail();
        String nomeDoador = request.getDoador().getNomeEmpresa();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy");

        String detalhesDoacao = String.format(
                "Produto: %s\nValidade: %s\nQuantidade: %d",
                donation.getTituloAnuncio(),
                donation.getDataValidade().format(formatter),
                donation.getQuantidade());

        String assunto = "Solicitação de Doação Aceita";
        String corpo = String.format("""
                Olá %s!

                Sua solicitação de doação foi aceita pelo doador %s.

                Detalhes da doação:
                %s

                Por favor, entre em contato com o doador para agendar a retirada do item.

                Atenciosamente,
                Equipe FoodBridge.
                """, request.getOrganizacao().getNomeOrganizacao(), nomeDoador, detalhesDoacao);

        emailService.sendEmail(emailOrganizacao, assunto, corpo);
    }

    public void rejectRequest(UUID idSolicitacao) {
        DonationRequest request = donationRequestRepository.findById(idSolicitacao)
                .orElseThrow(() -> new RuntimeException("Solicitação não encontrada."));

        if ("Aceita".equalsIgnoreCase(request.getStatus())) {
            throw new RuntimeException("Solicitação já foi aceita e não pode ser rejeitada.");
        }

        Donation donation = request.getDoacao();

        if (donation == null || donation.getOrganizacao() == null) {
            throw new RuntimeException("Doação não vinculada a uma organização.");
        }

        String emailOrganizacao = request.getOrganizacao().getEmail();
        String nomeOrganizacao = request.getOrganizacao().getNomeOrganizacao();
        String nomeDoador = request.getDoador().getNomeEmpresa();

        donation.setDisponivel(true);
        donation.setOrganizacao(null);
        donationRepository.save(donation);

        request.setStatus("Cancelada");
        donationRequestRepository.save(request);

        String assunto = "Solicitação de Doação Rejeitada";
        String corpo = String.format("""
                Olá %s,

                Infelizmente, sua solicitação de doação foi rejeitada pelo doador %s.

                A doação voltará a ficar disponível para outras organizações interessadas.

                Agradecemos sua compreensão.

                Atenciosamente,
                Equipe FoodBridge.
                """, nomeOrganizacao, nomeDoador);

        emailService.sendEmail(emailOrganizacao, assunto, corpo);
    }

    public void cancelRequest(UUID idSolicitacao) {
        DonationRequest request = donationRequestRepository.findById(idSolicitacao)
                .orElseThrow(() -> new RuntimeException("Solicitação não encontrada."));

        if ("Aceita".equalsIgnoreCase(request.getStatus())) {
            throw new RuntimeException("Solicitação já foi aceita e não pode ser cancelada.");
        }

        Donation donation = request.getDoacao();

        if (donation == null || donation.getOrganizacao() == null) {
            throw new RuntimeException("Doação não vinculada a uma organização.");
        }

        donation.setDisponivel(true);
        donation.setOrganizacao(null);
        donationRepository.save(donation);

        request.setStatus("Cancelada");
        donationRequestRepository.save(request);
    }
}
