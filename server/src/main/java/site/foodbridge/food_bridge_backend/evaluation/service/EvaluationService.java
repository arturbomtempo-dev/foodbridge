package site.foodbridge.food_bridge_backend.evaluation.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.donation.model.Donation;
import site.foodbridge.food_bridge_backend.donation.repository.DonationRepository;
import site.foodbridge.food_bridge_backend.donor.model.Donor;
import site.foodbridge.food_bridge_backend.donor.repository.DonorRepository;
import site.foodbridge.food_bridge_backend.evaluation.dto.EvaluationRequestDTO;
import site.foodbridge.food_bridge_backend.evaluation.dto.EvaluationResponseDTO;
import site.foodbridge.food_bridge_backend.evaluation.model.Evaluation;
import site.foodbridge.food_bridge_backend.evaluation.repository.EvaluationRepository;
import site.foodbridge.food_bridge_backend.organization.model.Organization;
import site.foodbridge.food_bridge_backend.organization.repository.OrganizationRepository;

@Service
@RequiredArgsConstructor
public class EvaluationService {

    private final EvaluationRepository evaluationRepository;
    private final DonorRepository donorRepository;
    private final OrganizationRepository organizationRepository;
    private final DonationRepository donationRepository;

    public Evaluation evaluate(EvaluationRequestDTO dto) {
        UUID idDoador = dto.idDoador();
        UUID idOrganizacao = dto.idOrganizacao();
        UUID idDoacao = dto.idDoacao();

        Donor doador = donorRepository.findById(idDoador)
                .orElseThrow(() -> new RuntimeException("Doador não encontrado."));

        Organization organizacao = organizationRepository.findById(idOrganizacao)
                .orElseThrow(() -> new RuntimeException("Organização não encontrada."));

        Donation doacao = donationRepository.findById(idDoacao)
                .orElseThrow(() -> new RuntimeException("Doação não encontrada."));

        boolean exists = evaluationRepository.existsByOrganizacaoAndDoacao(organizacao, doacao);
        if (exists) {
            throw new RuntimeException("Já existe uma avaliação para essa doação.");
        }

        Evaluation evaluation = new Evaluation();
        evaluation.setDoador(doador);
        evaluation.setOrganizacao(organizacao);
        evaluation.setDoacao(doacao);
        evaluation.setNota(dto.nota());
        evaluation.setFeedback(dto.feedback());
        evaluation.setDataHoraAvaliacao(LocalDateTime.now());

        return evaluationRepository.save(evaluation);
    }

    public List<EvaluationResponseDTO> getAllEvaluations() {
        return evaluationRepository.findAll().stream()
                .map(EvaluationResponseDTO::new)
                .toList();
    }
}
