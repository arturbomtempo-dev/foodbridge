package site.foodbridge.backend.donor.service;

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
import site.foodbridge.backend.donation.model.Donation;
import site.foodbridge.backend.donation.repository.DonationRepository;
import site.foodbridge.backend.donor.dto.DonorFormDTO;
import site.foodbridge.backend.donor.dto.DonorResponseDTO;
import site.foodbridge.backend.donor.model.Donor;
import site.foodbridge.backend.donor.repository.DonorRepository;

@Service
@RequiredArgsConstructor
public class DonorService {

    private static final String LOGO_FOLDER = "donors";

    private final DonorRepository donorRepository;
    private final DonationRepository donationRepository;
    private final PasswordEncoder passwordEncoder;
    private final FileStorageService fileStorageService;
    private final EmailService emailService;

    @Transactional
    public DonorResponseDTO register(DonorFormDTO form) {
        Donor donor = new Donor();
        applyForm(form, donor);
        donor.setPassword(passwordEncoder.encode(form.password()));
        String logoPath = fileStorageService.storeIfPresent(form.logo(), LOGO_FOLDER);
        donor.setLogoPath(logoPath);

        Donor savedDonor = fileStorageService.discardOnFailure(logoPath, () -> donorRepository.saveAndFlush(donor));
        emailService.send(savedDonor.getEmail(), "Bem-vindo à FoodBridge!", welcomeEmail(savedDonor));
        return DonorResponseDTO.from(savedDonor);
    }

    @Transactional(readOnly = true)
    public List<DonorResponseDTO> findAll() {
        return donorRepository.findAll().stream().map(DonorResponseDTO::from).toList();
    }

    @Transactional(readOnly = true)
    public DonorResponseDTO findById(UUID id) {
        return DonorResponseDTO.from(getEntity(id));
    }

    @Transactional(readOnly = true)
    public DonorResponseDTO findByEmail(String email) {
        return donorRepository.findByEmail(email)
                .map(DonorResponseDTO::from)
                .orElseThrow(() -> new ResourceNotFoundException("Doador não encontrado."));
    }

    @Transactional(readOnly = true)
    public StoredFile loadLogo(UUID id) {
        return fileStorageService.load(getEntity(id).getLogoPath());
    }

    @Transactional
    public DonorResponseDTO update(UUID id, DonorFormDTO form) {
        Donor donor = getEntity(id);
        applyForm(form, donor);

        if (StringUtils.hasText(form.password())) {
            donor.setPassword(passwordEncoder.encode(form.password()));
        }

        String previousLogoPath = donor.getLogoPath();
        String newLogoPath = fileStorageService.storeIfPresent(form.logo(), LOGO_FOLDER);

        if (newLogoPath != null) {
            donor.setLogoPath(newLogoPath);
        }

        Donor savedDonor = fileStorageService.discardOnFailure(newLogoPath, () -> donorRepository.saveAndFlush(donor));

        if (newLogoPath != null) {
            fileStorageService.delete(previousLogoPath);
        }

        return DonorResponseDTO.from(savedDonor);
    }

    @Transactional
    public void delete(UUID id) {
        Donor donor = getEntity(id);
        List<Donation> donations = donationRepository.findByDonorId(id);

        donorRepository.delete(donor);
        donorRepository.flush();

        donations.forEach(donation -> fileStorageService.delete(donation.getImagePath()));
        fileStorageService.delete(donor.getLogoPath());
        emailService.send(donor.getEmail(), "Conta Removida - FoodBridge", accountRemovedEmail(donor));
    }

    public Donor getEntity(UUID id) {
        return donorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Doador não encontrado."));
    }

    private void applyForm(DonorFormDTO form, Donor donor) {
        CompanyMapper.copyFormFields(form, donor);
        donor.setCompanyName(form.companyName());
    }

    private String welcomeEmail(Donor donor) {
        return """
                Olá %s,

                Seja bem-vindo à FoodBridge! É um prazer tê-lo conosco nessa missão de combater o desperdício e promover a solidariedade.

                Agora você pode cadastrar doações de alimentos para que organizações interessadas possam solicitá-las.

                Em caso de dúvidas ou sugestões, estamos à disposição.

                Atenciosamente,
                Equipe FoodBridge.
                """.formatted(donor.getResponsibleName());
    }

    private String accountRemovedEmail(Donor donor) {
        return """
                Olá %s,

                Sua conta foi removida com sucesso da plataforma FoodBridge.

                Caso tenha sido um engano ou deseje retornar, sinta-se à vontade para se cadastrar novamente a qualquer momento.

                Agradecemos sua colaboração até aqui.

                Atenciosamente,
                Equipe FoodBridge.
                """.formatted(donor.getResponsibleName());
    }
}
