package site.foodbridge.food_bridge_backend.donation.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import site.foodbridge.food_bridge_backend.donation.dto.DonationRequestDTO;
import site.foodbridge.food_bridge_backend.donation.dto.DonationResponseDTO;
import site.foodbridge.food_bridge_backend.donation.model.Donation;
import site.foodbridge.food_bridge_backend.donation.repository.DonationRepository;
import site.foodbridge.food_bridge_backend.donation_request.repository.DonationRequestRepository;
import site.foodbridge.food_bridge_backend.donor.model.Donor;
import site.foodbridge.food_bridge_backend.donor.repository.DonorRepository;
import site.foodbridge.food_bridge_backend.organization.model.Organization;
import site.foodbridge.food_bridge_backend.organization.repository.OrganizationRepository;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DonationService {

    private static final String UPLOAD_DIR = "uploads/imagem/doacao";
    private final DonationRequestRepository donationRequestRepository;

    private final DonationRepository donationRepository;
    private final DonorRepository donorRepository;
    private final OrganizationRepository organizationRepository;

    public Donation register(DonationRequestDTO dto) throws IOException {
        Donor doador = donorRepository.findById(dto.idDoador())
                .orElseThrow(() -> new RuntimeException("Doador não encontrado com o ID fornecido."));

        Organization organizacao = null;

        if (dto.idOrganizacao() != null) {
            organizacao = organizationRepository.findById(dto.idOrganizacao())
                    .orElseThrow(() -> new RuntimeException("Organização não encontrada com o ID fornecido."));
        }

        if (dto.dataFabricacao().getYear() < 2010) {
            throw new IllegalArgumentException("Data de fabricação deve ser de 2010 ou posterior.");
        }

        if (!dto.dataValidade().isAfter(dto.dataFabricacao())) {
            throw new IllegalArgumentException("Data de validade deve ser posterior à data de fabricação.");
        }

        Donation donation = new Donation();

        donation.setTituloAnuncio(dto.tituloAnuncio());
        donation.setDataFabricacao(dto.dataFabricacao());
        donation.setDataValidade(dto.dataValidade());
        donation.setQuantidade(dto.quantidade());
        donation.setDoador(doador);
        donation.setOrganizacao(organizacao);
        donation.setDisponivel(true);

        MultipartFile imagem = dto.imagem();

        if (imagem != null && !imagem.isEmpty()) {
            String filename = UUID.randomUUID().toString() + "_" + imagem.getOriginalFilename();
            Path filepath = Paths.get(UPLOAD_DIR, filename);

            Files.createDirectories(filepath.getParent());
            Files.copy(imagem.getInputStream(), filepath, StandardCopyOption.REPLACE_EXISTING);
            donation.setUrlImagem(filepath.toString());
        }

        return donationRepository.save(donation);
    }

    public List<DonationResponseDTO> getAllDonations() {
        return donationRepository.findAll().stream()
                .map(DonationResponseDTO::new)
                .toList();
    }

    public DonationResponseDTO getDonationById(UUID id) {
        Donation donation = donationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doação não encontrada com o ID fornecido."));

        return new DonationResponseDTO(donation);
    }

    public Donation getDonationEntityById(UUID id) {
        return donationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doação não encontrada com ID: " + id));
    }

    public void deleteDonationById(UUID id) throws IOException {
        Donation donation = donationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doação não encontrada com o ID fornecido."));

        donationRequestRepository.findByDoacaoId(id).ifPresent(donationRequest -> {
            donationRequest.setDoacao(null);
            donationRequestRepository.save(donationRequest);
        });

        String imagemPath = donation.getUrlImagem();
        if (imagemPath != null) {
            Files.deleteIfExists(Paths.get(imagemPath));
        }

        donationRepository.deleteById(id);
    }

    public List<DonationResponseDTO> getDonationsByDonor(UUID idDoador) {
        List<Donation> donations = donationRepository.findByDoadorId(idDoador);

        return donations.stream()
                .map(DonationResponseDTO::new)
                .collect(Collectors.toList());
    }

    public void updateDonationById(UUID id, DonationRequestDTO requestDTO) throws IOException {
        Donation donation = donationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doação não encontrada com o ID fornecido."));

        if (requestDTO.dataFabricacao().getYear() < 2010) {
            throw new IllegalArgumentException("Data de fabricação deve ser de 2010 ou posterior.");
        }

        if (!requestDTO.dataValidade().isAfter(requestDTO.dataFabricacao())) {
            throw new IllegalArgumentException("Data de validade deve ser posterior à data de fabricação.");
        }

        donation.setTituloAnuncio(requestDTO.tituloAnuncio());
        donation.setDataFabricacao(requestDTO.dataFabricacao());
        donation.setDataValidade(requestDTO.dataValidade());
        donation.setQuantidade(requestDTO.quantidade());

        MultipartFile imagem = requestDTO.imagem();
        if (imagem != null && !imagem.isEmpty()) {
            if (donation.getUrlImagem() != null && !donation.getUrlImagem().isEmpty()) {
                Files.deleteIfExists(Paths.get(donation.getUrlImagem()));
            }

            String filename = UUID.randomUUID().toString() + "_" + imagem.getOriginalFilename();
            Path filepath = Paths.get(UPLOAD_DIR, filename);

            Files.createDirectories(filepath.getParent());
            Files.copy(imagem.getInputStream(), filepath, StandardCopyOption.REPLACE_EXISTING);
            donation.setUrlImagem(filepath.toString());
        }

        donationRepository.save(donation);
    }
}
