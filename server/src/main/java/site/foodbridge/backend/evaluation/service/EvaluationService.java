package site.foodbridge.backend.evaluation.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.foodbridge.backend.common.exception.ConflictException;
import site.foodbridge.backend.common.exception.ResourceNotFoundException;
import site.foodbridge.backend.donor.model.Donor;
import site.foodbridge.backend.donor.repository.DonorRepository;
import site.foodbridge.backend.evaluation.dto.EvaluationCreateDTO;
import site.foodbridge.backend.evaluation.dto.EvaluationResponseDTO;
import site.foodbridge.backend.evaluation.model.Evaluation;
import site.foodbridge.backend.evaluation.repository.EvaluationRepository;
import site.foodbridge.backend.organization.model.Organization;
import site.foodbridge.backend.organization.repository.OrganizationRepository;

@Service
@RequiredArgsConstructor
public class EvaluationService {

    private final EvaluationRepository evaluationRepository;
    private final DonorRepository donorRepository;
    private final OrganizationRepository organizationRepository;

    @Transactional
    public EvaluationResponseDTO create(EvaluationCreateDTO dto) {
        Donor donor = donorRepository.findById(dto.donorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doador não encontrado."));
        Organization organization = organizationRepository.findById(dto.organizationId())
                .orElseThrow(() -> new ResourceNotFoundException("Organização não encontrada."));

        if (evaluationRepository.existsByOrganizationIdAndDonorId(organization.getId(), donor.getId())) {
            throw new ConflictException("Você já avaliou este doador.");
        }

        Evaluation evaluation = new Evaluation();
        evaluation.setDonor(donor);
        evaluation.setOrganization(organization);
        evaluation.setRating(dto.rating());
        evaluation.setFeedback(Objects.requireNonNullElse(dto.feedback(), "").trim());
        evaluation.setCreatedAt(LocalDateTime.now());

        return EvaluationResponseDTO.from(evaluationRepository.save(evaluation));
    }

    @Transactional(readOnly = true)
    public List<EvaluationResponseDTO> findAll() {
        return evaluationRepository.findAll().stream().map(EvaluationResponseDTO::from).toList();
    }

    @Transactional(readOnly = true)
    public List<EvaluationResponseDTO> findByDonor(UUID donorId) {
        return evaluationRepository.findByDonorIdOrderByCreatedAtDesc(donorId).stream()
                .map(EvaluationResponseDTO::from)
                .toList();
    }
}
