package site.foodbridge.food_bridge_backend.organization.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.common.email.service.EmailService;
import site.foodbridge.food_bridge_backend.donation.model.Donation;
import site.foodbridge.food_bridge_backend.donation.repository.DonationRepository;
import site.foodbridge.food_bridge_backend.donation_request.model.DonationRequest;
import site.foodbridge.food_bridge_backend.donation_request.repository.DonationRequestRepository;
import site.foodbridge.food_bridge_backend.organization.dto.OrganizationRequestDTO;
import site.foodbridge.food_bridge_backend.organization.dto.OrganizationResponseDTO;
import site.foodbridge.food_bridge_backend.organization.model.Organization;
import site.foodbridge.food_bridge_backend.organization.repository.OrganizationRepository;

@Service
@RequiredArgsConstructor
public class OrganizationService {

    private static final String UPLOAD_DIR = "uploads/logo/organization";
    private final OrganizationRepository organizationRepository;
    private final DonationRepository donationRepository;
    private final DonationRequestRepository donationRequestRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    public Organization register(OrganizationRequestDTO dto) throws IOException {
        Organization organization = new Organization();

        organization.setNomeOrganizacao(dto.nomeOrganizacao());
        organization.setAnoFundacao(dto.anoFundacao());
        organization.setCnpj(dto.cnpj());
        organization.setNomeResponsavel(dto.nomeResponsavel());
        organization.setTelefone(dto.telefone());
        organization.setEmail(dto.email());
        organization.setCep(dto.cep());
        organization.setLogradouro(dto.logradouro());
        organization.setComplemento(dto.complemento());
        organization.setBairro(dto.bairro());
        organization.setCidade(dto.cidade());
        organization.setCausa(dto.causa());
        organization.setSenha(passwordEncoder.encode(dto.senha()));

        if (dto.logo() != null && !dto.logo().isEmpty()) {
            String filename = UUID.randomUUID().toString() + "_" + dto.logo().getOriginalFilename();
            Path filepath = Paths.get(UPLOAD_DIR, filename);

            Files.createDirectories(filepath.getParent());
            Files.copy(dto.logo().getInputStream(), filepath, StandardCopyOption.REPLACE_EXISTING);
            organization.setUrlLogo(filepath.toString());
        }

        Organization savedOrganization = organizationRepository.save(organization);

        String subject = "Cadastro realizado com sucesso - FoodBridge";

        String body = String.format(
                """
                        Olá %s,

                        Seja bem-vinda à FoodBridge!

                        Sua organização foi cadastrada com sucesso na plataforma. Agora você pode solicitar doações e acompanhar todas as suas atividades pelo nosso sistema.

                        Em caso de dúvidas ou sugestões, estamos à disposição para ajudar.

                        Atenciosamente,
                        Equipe FoodBridge.
                        """,
                savedOrganization.getNomeResponsavel());

        emailService.sendEmail(savedOrganization.getEmail(), subject, body);

        return savedOrganization;
    }

    public List<OrganizationResponseDTO> getAllOrganizations() {
        return organizationRepository.findAll().stream().map(OrganizationResponseDTO::new).toList();
    }

    public Organization getOrganizationEntityById(UUID id) {
        return organizationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Organização não encontrada com o ID fornecido."));
    }

    public OrganizationResponseDTO getOrganizationById(UUID id) {
        Organization organization = getOrganizationEntityById(id);
        return new OrganizationResponseDTO(organization);
    }

    public OrganizationResponseDTO getOrganizationByEmail(String email) {
        Organization organization = organizationRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Organização não encontrado com o email: " + email));
        return new OrganizationResponseDTO(organization);
    }

    public void updateOrganizationById(UUID id, OrganizationRequestDTO requestDTO) throws IOException {
        var organizationExists = organizationRepository.findById(id);

        if (organizationExists.isEmpty()) {
            throw new RuntimeException("Organização não encontrada com o ID fornecido.");
        } else {
            var organization = organizationExists.get();
            organization.setNomeResponsavel(requestDTO.nomeResponsavel());
            organization.setAnoFundacao(requestDTO.anoFundacao());
            organization.setCausa(requestDTO.causa());
            organization.setCnpj(requestDTO.cnpj());
            organization.setTelefone(requestDTO.telefone());
            organization.setEmail(requestDTO.email());
            organization.setCep(requestDTO.cep());
            organization.setLogradouro(requestDTO.logradouro());
            organization.setComplemento(requestDTO.complemento());
            organization.setBairro(requestDTO.bairro());
            organization.setCidade(requestDTO.cidade());
            organization.setNomeOrganizacao(requestDTO.nomeOrganizacao());

            if (requestDTO.senha() != null && !requestDTO.senha().isEmpty()) {
                organization.setSenha(passwordEncoder.encode(requestDTO.senha()));
            }

            if (requestDTO.logo() != null && !requestDTO.logo().isEmpty()) {
                if (organization.getUrlLogo() != null && !organization.getUrlLogo().isEmpty()) {
                    try {
                        Path oldLogoPath = Paths.get(organization.getUrlLogo());
                        if (Files.exists(oldLogoPath)) {
                            Files.delete(oldLogoPath);
                        }
                    } catch (IOException e) {
                        System.err.println("Não foi possível atualizar a logo antiga: " + e.getMessage());
                    }
                }

                String filename = UUID.randomUUID().toString() + "_" + requestDTO.logo().getOriginalFilename();
                Path filepath = Paths.get(UPLOAD_DIR, filename);

                Files.createDirectories(filepath.getParent());
                Files.copy(requestDTO.logo().getInputStream(), filepath, StandardCopyOption.REPLACE_EXISTING);
                organization.setUrlLogo(filepath.toString());
            }

            organizationRepository.save(organization);
        }
    }

    public void deleteOrganizationById(UUID id) {
        var orgOpt = organizationRepository.findById(id);

        if (orgOpt.isEmpty()) {
            throw new RuntimeException("Organização não encontrada com o ID fornecido para deleção.");
        }

        Organization org = orgOpt.get();

        List<Donation> doacoes = donationRepository.findByOrganizacao(org);
        for (Donation d : doacoes) {
            d.setOrganizacao(null);
            d.setDisponivel(true);
            donationRepository.save(d);
        }

        List<DonationRequest> solicitacoes = donationRequestRepository.findByOrganizacao(org);
        for (DonationRequest s : solicitacoes) {
            s.setOrganizacao(null);
            s.setStatus("Cancelada");
            donationRequestRepository.save(s);
        }

        organizationRepository.deleteById(id);

        // Envio de e-mail
        String subject = "Conta excluída com sucesso - FoodBridge";

        String body = String.format(
                """
                        Olá %s,

                        Informamos que a conta da sua organização foi excluída com sucesso da plataforma FoodBridge.

                        Caso essa ação não tenha sido realizada por você ou deseje retornar à plataforma, entre em contato conosco.

                        Agradecemos pela parceria durante o tempo em que esteve conosco.

                        Atenciosamente,
                        Equipe FoodBridge.
                        """,
                org.getNomeResponsavel());

        emailService.sendEmail(org.getEmail(), subject, body);
    }
}
