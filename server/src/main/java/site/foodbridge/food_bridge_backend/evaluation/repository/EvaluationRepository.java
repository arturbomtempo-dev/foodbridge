package site.foodbridge.food_bridge_backend.evaluation.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import site.foodbridge.food_bridge_backend.donation.model.Donation;
import site.foodbridge.food_bridge_backend.evaluation.model.Evaluation;
import site.foodbridge.food_bridge_backend.organization.model.Organization;

public interface EvaluationRepository extends JpaRepository<Evaluation, UUID> {

    boolean existsByOrganizacaoIdAndDoadorId(UUID idOrganizacao, UUID idDoador);

    boolean existsByOrganizacaoAndDoacao(Organization organizacao, Donation doacao);
}
