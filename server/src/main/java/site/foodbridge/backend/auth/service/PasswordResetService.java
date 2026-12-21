package site.foodbridge.backend.auth.service;

import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.foodbridge.backend.common.email.EmailService;
import site.foodbridge.backend.common.exception.ResourceNotFoundException;
import site.foodbridge.backend.common.model.Company;
import site.foodbridge.backend.donor.repository.DonorRepository;
import site.foodbridge.backend.organization.model.Organization;
import site.foodbridge.backend.organization.repository.OrganizationRepository;

@Service
@RequiredArgsConstructor
public class PasswordResetService {

    private static final String SUBJECT = "Redefinição de Senha - FoodBridge";

    private final DonorRepository donorRepository;
    private final OrganizationRepository organizationRepository;
    private final PasswordGenerator passwordGenerator;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    @Transactional
    public void resetPassword(String email) {
        Company company = donorRepository.findByEmail(email)
                .map(Company.class::cast)
                .or(() -> organizationRepository.findByEmail(email))
                .orElseThrow(() -> new ResourceNotFoundException("E-mail não encontrado."));

        String newPassword = passwordGenerator.generate();
        company.setPassword(passwordEncoder.encode(newPassword));

        emailService.send(email, SUBJECT, buildBody(greetingName(company), newPassword));
    }

    private String greetingName(Company company) {
        return company instanceof Organization organization
                ? organization.getOrganizationName()
                : company.getResponsibleName();
    }

    private String buildBody(String name, String newPassword) {
        return """
                Olá %s,

                Conforme solicitado, sua senha foi redefinida com sucesso.

                Nova senha de acesso: %s

                Por motivos de segurança, recomendamos que você altere esta senha assim que fizer login em sua conta.

                Se você não solicitou essa redefinição, entre em contato conosco imediatamente.

                Atenciosamente,
                Equipe FoodBridge.
                """.formatted(name, newPassword);
    }
}
