package site.foodbridge.food_bridge_backend.auth.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.common.email.service.EmailService;
import site.foodbridge.food_bridge_backend.donor.model.Donor;
import site.foodbridge.food_bridge_backend.donor.repository.DonorRepository;
import site.foodbridge.food_bridge_backend.organization.model.Organization;
import site.foodbridge.food_bridge_backend.organization.repository.OrganizationRepository;

@Service
@RequiredArgsConstructor
public class PasswordResetService {

    private final DonorRepository donorRepository;
    private final OrganizationRepository organizationRepository;
    private final PasswordGeneratorService passwordGenerator;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;

    public boolean resetPassword(String email) {
        Donor donor = donorRepository.findByEmail(email).orElse(null);

        if (donor != null) {
            String newPassword = passwordGenerator.generateRandomPassword();

            donor.setSenha(passwordEncoder.encode(newPassword));
            donorRepository.save(donor);

            String subject = "Redefinição de Senha - FoodBridge";

            String corpo = String.format(
                    """
                            Olá %s,

                            Conforme solicitado, sua senha foi redefinida com sucesso.

                            Nova senha de acesso: %s

                            Por motivos de segurança, recomendamos que você altere esta senha assim que fizer login em sua conta.

                            Se você não solicitou essa redefinição, entre em contato conosco imediatamente.

                            Atenciosamente,
                            Equipe FoodBridge.
                            """,
                    donor.getNomeResponsavel(), newPassword);

            emailService.sendEmail(email, subject, corpo);
            return true;
        }

        Organization organization = organizationRepository.findByEmail(email).orElse(null);

        if (organization != null) {
            String newPassword = passwordGenerator.generateRandomPassword();

            organization.setSenha(passwordEncoder.encode(newPassword));
            organizationRepository.save(organization);

            String subject = "Redefinição de Senha - FoodBridge";
            String body = "Olá " + organization.getNomeOrganizacao() + "!\n\n" +
                    "Sua senha foi redefinida com sucesso.\n" +
                    "Sua nova senha é: " + newPassword + "\n\n" +
                    "Recomendamos que você altere esta senha após o login.\n\n" +
                    "Atenciosamente,\nEquipe FoodBridge";

            emailService.sendEmail(email, subject, body);
            return true;
        }

        return false;
    }
}
