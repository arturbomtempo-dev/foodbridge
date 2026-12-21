package site.foodbridge.backend.evaluation.repository;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import site.foodbridge.backend.evaluation.model.Evaluation;

public interface EvaluationRepository extends JpaRepository<Evaluation, UUID> {

    boolean existsByOrganizationIdAndDonorId(UUID organizationId, UUID donorId);

    List<Evaluation> findByDonorIdOrderByCreatedAtDesc(UUID donorId);

    @Query("select coalesce(avg(evaluation.rating), 0) from Evaluation evaluation where evaluation.donor.id = :donorId")
    double findAverageRatingByDonorId(@Param("donorId") UUID donorId);
}
