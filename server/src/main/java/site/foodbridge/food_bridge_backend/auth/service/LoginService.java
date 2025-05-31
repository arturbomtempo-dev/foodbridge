package site.foodbridge.food_bridge_backend.auth.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.auth.dto.LoginRequestDTO;
import site.foodbridge.food_bridge_backend.auth.dto.LoginResponseDTO;
import site.foodbridge.food_bridge_backend.donor.model.Donor;
import site.foodbridge.food_bridge_backend.donor.repository.DonorRepository;
import site.foodbridge.food_bridge_backend.organization.model.Organization;
import site.foodbridge.food_bridge_backend.organization.repository.OrganizationRepository;
import site.foodbridge.food_bridge_backend.security.authentication.JwtTokenService;

@Service
@RequiredArgsConstructor
public class LoginService {

    private final DonorRepository donorRepository;
    private final OrganizationRepository organizationRepository;
    private final JwtTokenService tokenService;
    private final PasswordEncoder passwordEncoder;

    public LoginResponseDTO login(LoginRequestDTO request) {
        if ("DONOR".equalsIgnoreCase(request.type())) {
            Donor donor = donorRepository.findByEmail(request.email())
                    .orElseThrow(() -> new IllegalArgumentException("Doador não encontrado."));

            if (!passwordEncoder.matches(request.password(), donor.getSenha())) {
                throw new IllegalArgumentException("Senha inválida.");
            }

            String token = tokenService.generateToken(donor);
            return new LoginResponseDTO(token);

        } else if ("ORGANIZATION".equalsIgnoreCase(request.type())) {
            Organization organization = organizationRepository.findByEmail(request.email())
                    .orElseThrow(() -> new IllegalArgumentException("Organização não encontrada."));

            if (!passwordEncoder.matches(request.password(), organization.getSenha())) {
                throw new IllegalArgumentException("Senha inválida.");
            }

            String token = tokenService.generateToken(organization);
            return new LoginResponseDTO(token);
        }

        throw new IllegalArgumentException("Tipo de usuário inválido.");
    }
}
