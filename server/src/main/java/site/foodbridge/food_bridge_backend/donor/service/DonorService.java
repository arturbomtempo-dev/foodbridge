package site.foodbridge.food_bridge_backend.donor.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.donor.dto.DonorResponseDTO;
import site.foodbridge.food_bridge_backend.common.email.service.EmailService;
import site.foodbridge.food_bridge_backend.donation_request.service.DonationRequestService;
import site.foodbridge.food_bridge_backend.donor.dto.DonorRequestDTO;
import site.foodbridge.food_bridge_backend.donor.model.Donor;
import site.foodbridge.food_bridge_backend.donor.repository.DonorRepository;
import site.foodbridge.food_bridge_backend.evaluation.service.EvaluationService;
import site.foodbridge.food_bridge_backend.organization.service.OrganizationService;
import site.foodbridge.food_bridge_backend.donor.dto.DonorMetricsDTO;

@Service
@RequiredArgsConstructor
public class DonorService {

    private static final String UPLOAD_DIR = "uploads/logo/doador";
    private final DonorRepository donorRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;
    private final EvaluationService evaluationService;
    private final DonationRequestService donationRequestService;
    private final OrganizationService organizationService;

    public Donor register(DonorRequestDTO dto) throws IOException {
        Donor donor = new Donor();

        donor.setNomeResponsavel(dto.nomeResponsavel());
        donor.setCnpj(dto.cnpj());
        donor.setTelefone(dto.telefone());
        donor.setEmail(dto.email());
        donor.setCep(dto.cep());
        donor.setLogradouro(dto.logradouro());
        donor.setComplemento(dto.complemento());
        donor.setBairro(dto.bairro());
        donor.setCidade(dto.cidade());
        donor.setNomeEmpresa(dto.nomeEmpresa());
        donor.setSenha(passwordEncoder.encode(dto.senha()));

        if (dto.logo() != null && !dto.logo().isEmpty()) {
            String filename = UUID.randomUUID().toString() + "_" + dto.logo().getOriginalFilename();
            Path filepath = Paths.get(UPLOAD_DIR, filename);

            Files.createDirectories(filepath.getParent());
            Files.copy(dto.logo().getInputStream(), filepath, StandardCopyOption.REPLACE_EXISTING);
            donor.setUrlLogo(filepath.toString());
        }

        Donor savedDonor = donorRepository.save(donor);

        String subject = "Bem-vindo à FoodBridge!";

        String corpo = String.format(
                """
                        Olá %s,

                        Seja bem-vindo à FoodBridge! É um prazer tê-lo conosco nessa missão de combater o desperdício e promover a solidariedade.

                        Agora você pode cadastrar doações de alimentos para que organizações interessadas possam solicitá-las.

                        Em caso de dúvidas ou sugestões, estamos à disposição.

                        Atenciosamente,
                        Equipe FoodBridge.
                        """,
                donor.getNomeResponsavel());

        emailService.sendEmail(donor.getEmail(), subject, corpo);

        return savedDonor;
    }

    public List<DonorResponseDTO> getAllDonors() {
        return donorRepository.findAll().stream().map(DonorResponseDTO::new).toList();
    }

    public Donor getDonorEntityById(UUID id) {
        return donorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doador não encontrado com o ID fornecido."));
    }

    public DonorResponseDTO getDonorById(UUID id) {
        Donor donor = getDonorEntityById(id);
        return new DonorResponseDTO(donor);
    }

    public DonorResponseDTO getDonorByEmail(String email) {
        Donor donor = donorRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Doador não encontrado com o email: " + email));
        return new DonorResponseDTO(donor);
    }

    public void updateDonorById(UUID id, DonorRequestDTO requestDTO) throws IOException {
        var donorExists = donorRepository.findById(id);

        if (donorExists.isEmpty()) {
            throw new RuntimeException("Doador não encontrado com o ID fornecido.");
        } else {
            var donor = donorExists.get();
            donor.setNomeResponsavel(requestDTO.nomeResponsavel());
            donor.setCnpj(requestDTO.cnpj());
            donor.setTelefone(requestDTO.telefone());
            donor.setEmail(requestDTO.email());
            donor.setCep(requestDTO.cep());
            donor.setLogradouro(requestDTO.logradouro());
            donor.setComplemento(requestDTO.complemento());
            donor.setBairro(requestDTO.bairro());
            donor.setCidade(requestDTO.cidade());
            donor.setNomeEmpresa(requestDTO.nomeEmpresa());

            if (requestDTO.senha() != null && !requestDTO.senha().isEmpty()) {
                donor.setSenha(passwordEncoder.encode(requestDTO.senha()));
            }

            if (requestDTO.logo() != null && !requestDTO.logo().isEmpty()) {
                if (donor.getUrlLogo() != null && !donor.getUrlLogo().isEmpty()) {
                    try {
                        Path oldLogoPath = Paths.get(donor.getUrlLogo());
                        if (Files.exists(oldLogoPath)) {
                            Files.delete(oldLogoPath);
                        }
                    } catch (IOException e) {
                        System.err.println("Não foi possível excluir a logo antiga: " + e.getMessage());
                    }
                }

                String filename = UUID.randomUUID().toString() + "_" + requestDTO.logo().getOriginalFilename();
                Path filepath = Paths.get(UPLOAD_DIR, filename);

                Files.createDirectories(filepath.getParent());
                Files.copy(requestDTO.logo().getInputStream(), filepath, StandardCopyOption.REPLACE_EXISTING);
                donor.setUrlLogo(filepath.toString());
            }

            donorRepository.save(donor);
        }
    }

    public void deleteDonorById(UUID id) {
        if (!donorRepository.existsById(id)) {
            throw new RuntimeException("Doador não encontrado com o ID fornecido para deleção.");
        }

        Donor donor = donorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Erro ao buscar o doador para envio de e-mail."));

        donorRepository.deleteById(id);

        String subject = "Conta Removida - FoodBridge";

        String body = String.format(
                """
                        Olá %s,

                        Sua conta foi removida com sucesso da plataforma FoodBridge.

                        Caso tenha sido um engano ou deseje retornar, sinta-se à vontade para se cadastrar novamente a qualquer momento.

                        Agradecemos sua colaboração até aqui.

                        Atenciosamente,
                        Equipe FoodBridge.
                        """,
                donor.getNomeResponsavel());

        emailService.sendEmail(donor.getEmail(), subject, body);
    }

    private double calcularTaxaSatisfacao(UUID donorId) {
        var avaliacoes = evaluationService.getAllEvaluations();
        var avaliacoesDoDoador = avaliacoes.stream()
                .filter(av -> av.idDoador().equals(donorId))
                .toList();

        if (avaliacoesDoDoador.isEmpty())
            return 0.0;

        double somaNotas = avaliacoesDoDoador.stream()
                .mapToInt(av -> av.nota())
                .sum();

        return somaNotas / (double) avaliacoesDoDoador.size();
    }

    private int calcularTotalOrganizacoesBeneficiadas(UUID donorId) {
        var solicitacoes = donationRequestService.getAllDonationRequests();
        return solicitacoes.stream()
                .filter(s -> s.idDoador().equals(donorId) && s.status().equals("Aceita"))
                .map(s -> s.idOrganizacao())
                .distinct()
                .toList()
                .size();
    }

    private int getQuantidadePorCausaBeneficiada(UUID donorId, String causa) {
        var solicitacoes = donationRequestService.getAllDonationRequests();

        return (int) solicitacoes.stream()
                .filter(s -> s.idDoador().equals(donorId) && s.status().equals("Aceita"))
                .filter(s -> {
                    // Obtém a organização pelo ID da solicitação
                    var organization = organizationService.getOrganizationEntityById(s.idOrganizacao());
                    return organization.getCausa().equals(causa);
                })
                .count();
    }

    private List<Map<String, Double>> calcularPorcentagemPorCausaBeneficiada(UUID donorId) {
        var causas = organizationService.getAllOrganizations().stream()
                .map(org -> org.causa())
                .distinct()
                .toList();

        int totalDoacoes = donationRequestService.getAllDonationRequests().stream()
                .filter(s -> s.idDoador().equals(donorId) && s.status().equals("Aceita"))
                .toList()
                .size();

        if (totalDoacoes == 0) {
            return List.of();
        }

        List<Map<String, Double>> porcentagemPorCausa = causas.stream()
                .map(causa -> Map.of(causa,
                        (getQuantidadePorCausaBeneficiada(donorId, causa) / (double) totalDoacoes) * 100))
                .toList();

        return porcentagemPorCausa;
    }

    public DonorMetricsDTO getMetricsForDonor(UUID donorId) {
        double taxaSatisfacao = calcularTaxaSatisfacao(donorId);
        int totalOrganizacoes = calcularTotalOrganizacoesBeneficiadas(donorId);
        List<Map<String, Double>> porcentagemPorCausa = calcularPorcentagemPorCausaBeneficiada(donorId);

        return new DonorMetricsDTO(taxaSatisfacao, totalOrganizacoes, porcentagemPorCausa);
    }
}
