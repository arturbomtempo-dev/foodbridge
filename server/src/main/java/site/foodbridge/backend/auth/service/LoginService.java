package site.foodbridge.backend.auth.service;

import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import site.foodbridge.backend.auth.dto.LoginRequestDTO;
import site.foodbridge.backend.auth.dto.LoginResponseDTO;
import site.foodbridge.backend.common.exception.InvalidCredentialsException;
import site.foodbridge.backend.common.model.Company;
import site.foodbridge.backend.donor.repository.DonorRepository;
import site.foodbridge.backend.organization.repository.OrganizationRepository;
import site.foodbridge.backend.security.JwtTokenService;

@Service
@RequiredArgsConstructor
public class LoginService {

    private final DonorRepository donorRepository;
    private final OrganizationRepository organizationRepository;
    private final JwtTokenService tokenService;
    private final PasswordEncoder passwordEncoder;

    public LoginResponseDTO login(LoginRequestDTO request) {
        Optional<? extends Company> account = switch (request.type()) {
            case DONOR -> donorRepository.findByEmail(request.email());
            case ORGANIZATION -> organizationRepository.findByEmail(request.email());
        };

        Company company = account
                .filter(found -> passwordEncoder.matches(request.password(), found.getPassword()))
                .orElseThrow(() -> new InvalidCredentialsException("E-mail ou senha incorretos."));

        return new LoginResponseDTO(tokenService.generateToken(company.getEmail(), request.type()));
    }
}
