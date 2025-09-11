package site.foodbridge.food_bridge_backend.evaluation.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import site.foodbridge.food_bridge_backend.evaluation.model.Evaluation;

public interface EvaluationRepository extends JpaRepository<Evaluation, UUID> {

    boolean existsByOrganizacaoIdAndDoadorId(UUID idOrganizacao, UUID idDoador);
}
