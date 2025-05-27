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
            emailService.sendPasswordResetEmail(email, newPassword);

            return true;
        }

        Organization organization = organizationRepository.findByEmail(email).orElse(null);

        if (organization != null) {
            String newPassword = passwordGenerator.generateRandomPassword();

            organization.setSenha(passwordEncoder.encode(newPassword));
            organizationRepository.save(organization);
            emailService.sendPasswordResetEmail(email, newPassword);

            return true;
        }

        return false;
    }
}
