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
import site.foodbridge.food_bridge_backend.organization.dto.OrganizationRequestDTO;
import site.foodbridge.food_bridge_backend.organization.dto.OrganizationResponseDTO;
import site.foodbridge.food_bridge_backend.organization.model.Organization;
import site.foodbridge.food_bridge_backend.organization.repository.OrganizationRepository;

@Service
@RequiredArgsConstructor
public class OrganizationService {

    private static final String UPLOAD_DIR = "uploads/logo/organization";
    private final OrganizationRepository organizationRepository;
    private final PasswordEncoder passwordEncoder;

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

        return organizationRepository.save(organization);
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
}
