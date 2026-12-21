package site.foodbridge.backend.organization.service;

import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import site.foodbridge.backend.common.email.EmailService;
import site.foodbridge.backend.common.exception.ResourceNotFoundException;
import site.foodbridge.backend.common.mapper.CompanyMapper;
import site.foodbridge.backend.common.storage.FileStorageService;
import site.foodbridge.backend.common.storage.StoredFile;
import site.foodbridge.backend.donation.repository.DonationRepository;
import site.foodbridge.backend.donationrequest.model.DonationRequestStatus;
import site.foodbridge.backend.donationrequest.repository.DonationRequestRepository;
import site.foodbridge.backend.organization.dto.OrganizationFormDTO;
import site.foodbridge.backend.organization.dto.OrganizationResponseDTO;
import site.foodbridge.backend.organization.model.Organization;
import site.foodbridge.backend.organization.repository.OrganizationRepository;

@Service
@RequiredArgsConstructor
public class OrganizationService {

    private static final String LOGO_FOLDER = "organizations";

    private final OrganizationRepository organizationRepository;
    private final DonationRepository donationRepository;
    private final DonationRequestRepository donationRequestRepository;
    private final PasswordEncoder passwordEncoder;
    private final FileStorageService fileStorageService;
    private final EmailService emailService;

    @Transactional
    public OrganizationResponseDTO register(OrganizationFormDTO form) {
        Organization organization = new Organization();
        applyForm(form, organization);
        organization.setPassword(passwordEncoder.encode(form.password()));

        String logoPath = fileStorageService.storeIfPresent(form.logo(), LOGO_FOLDER);
        organization.setLogoPath(logoPath);

        Organization savedOrganization = fileStorageService.discardOnFailure(
                logoPath, () -> organizationRepository.saveAndFlush(organization));
        emailService.send(savedOrganization.getEmail(), "Cadastro realizado com sucesso | FoodBridge",
                welcomeEmail(savedOrganization));
        return OrganizationResponseDTO.from(savedOrganization);
    }

    @Transactional(readOnly = true)
    public List<OrganizationResponseDTO> findAll() {
        return organizationRepository.findAll().stream().map(OrganizationResponseDTO::from).toList();
    }

    @Transactional(readOnly = true)
    public OrganizationResponseDTO findById(UUID id) {
        return OrganizationResponseDTO.from(getEntity(id));
    }

    @Transactional(readOnly = true)
    public OrganizationResponseDTO findByEmail(String email) {
        return organizationRepository.findByEmail(email)
                .map(OrganizationResponseDTO::from)
                .orElseThrow(() -> new ResourceNotFoundException("Organização não encontrada."));
    }

    @Transactional(readOnly = true)
    public StoredFile loadLogo(UUID id) {
        return fileStorageService.load(getEntity(id).getLogoPath());
    }

    @Transactional
    public OrganizationResponseDTO update(UUID id, OrganizationFormDTO form) {
        Organization organization = getEntity(id);
        applyForm(form, organization);

        if (StringUtils.hasText(form.password())) {
            organization.setPassword(passwordEncoder.encode(form.password()));
        }

        String previousLogoPath = organization.getLogoPath();
        String newLogoPath = fileStorageService.storeIfPresent(form.logo(), LOGO_FOLDER);

        if (newLogoPath != null) {
            organization.setLogoPath(newLogoPath);
        }

        Organization savedOrganization = fileStorageService.discardOnFailure(
                newLogoPath, () -> organizationRepository.saveAndFlush(organization));

        if (newLogoPath != null) {
            fileStorageService.delete(previousLogoPath);
        }

        return OrganizationResponseDTO.from(savedOrganization);
    }

    @Transactional
    public void delete(UUID id) {
        Organization organization = getEntity(id);

        donationRepository.findByOrganizationId(id).forEach(donation -> {
            donation.setOrganization(null);
            donation.setAvailable(true);
        });

        donationRequestRepository.findByOrganizationId(id).forEach(request -> {
            request.setOrganization(null);
            request.setStatus(DonationRequestStatus.CANCELED);
        });

        organizationRepository.delete(organization);
        organizationRepository.flush();

        fileStorageService.delete(organization.getLogoPath());
        emailService.send(organization.getEmail(), "Conta excluída com sucesso | FoodBridge",
                accountRemovedEmail(organization));
    }

    public Organization getEntity(UUID id) {
        return organizationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Organização não encontrada."));
    }

    private void applyForm(OrganizationFormDTO form, Organization organization) {
        CompanyMapper.copyFormFields(form, organization);
        organization.setOrganizationName(form.organizationName());
        organization.setFoundingYear(form.foundingYear());
        organization.setCause(form.cause());
    }

    private String welcomeEmail(Organization organization) {
        return """
                Olá %s,

                Seja bem-vinda à FoodBridge!

                Sua organização foi cadastrada com sucesso na plataforma. Agora você pode solicitar doações e acompanhar todas as suas atividades pelo nosso sistema.

                Em caso de dúvidas ou sugestões, estamos à disposição para ajudar.

                Atenciosamente,
                Equipe FoodBridge.
                """.formatted(organization.getResponsibleName());
    }

    private String accountRemovedEmail(Organization organization) {
        return """
                Olá %s,

                Informamos que a conta da sua organização foi excluída com sucesso da plataforma FoodBridge.

                Caso essa ação não tenha sido realizada por você ou deseje retornar à plataforma, entre em contato conosco.

                Agradecemos pela parceria durante o tempo em que esteve conosco.

                Atenciosamente,
                Equipe FoodBridge.
                """.formatted(organization.getResponsibleName());
    }
}
