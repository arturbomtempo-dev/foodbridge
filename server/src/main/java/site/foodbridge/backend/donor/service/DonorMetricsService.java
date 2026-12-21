package site.foodbridge.backend.donor.service;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.foodbridge.backend.common.exception.ResourceNotFoundException;
import site.foodbridge.backend.donationrequest.model.DonationRequestStatus;
import site.foodbridge.backend.donationrequest.repository.CauseCount;
import site.foodbridge.backend.donationrequest.repository.DonationRequestRepository;
import site.foodbridge.backend.donor.dto.CausePercentageDTO;
import site.foodbridge.backend.donor.dto.DonorMetricsDTO;
import site.foodbridge.backend.donor.repository.DonorRepository;
import site.foodbridge.backend.evaluation.repository.EvaluationRepository;
import site.foodbridge.backend.organization.model.Cause;
import site.foodbridge.backend.organization.repository.OrganizationRepository;

@Service
@RequiredArgsConstructor
public class DonorMetricsService {

    private final DonorRepository donorRepository;
    private final EvaluationRepository evaluationRepository;
    private final DonationRequestRepository donationRequestRepository;
    private final OrganizationRepository organizationRepository;

    @Transactional(readOnly = true)
    public DonorMetricsDTO getMetrics(UUID donorId) {
        if (!donorRepository.existsById(donorId)) {
            throw new ResourceNotFoundException("Doador não encontrado.");
        }

        return new DonorMetricsDTO(
                evaluationRepository.findAverageRatingByDonorId(donorId),
                donationRequestRepository.countDistinctOrganizationsByDonorIdAndStatus(
                        donorId, DonationRequestStatus.ACCEPTED),
                causePercentages(donorId));
    }

    private List<CausePercentageDTO> causePercentages(UUID donorId) {
        long acceptedRequests = donationRequestRepository.countByDonorIdAndStatus(
                donorId, DonationRequestStatus.ACCEPTED);

        if (acceptedRequests == 0) {
            return List.of();
        }

        Map<Cause, Long> totalsByCause = donationRequestRepository
                .countByCauseForDonorAndStatus(donorId, DonationRequestStatus.ACCEPTED).stream()
                .filter(count -> count.getCause() != null)
                .collect(Collectors.toMap(CauseCount::getCause, CauseCount::getTotal));

        return organizationRepository.findDistinctCauses().stream()
                .sorted(Comparator.naturalOrder())
                .map(cause -> new CausePercentageDTO(
                        cause,
                        totalsByCause.getOrDefault(cause, 0L) * 100.0 / acceptedRequests))
                .toList();
    }
}
