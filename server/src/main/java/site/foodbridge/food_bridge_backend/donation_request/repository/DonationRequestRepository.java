package site.foodbridge.food_bridge_backend.donation_request.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import site.foodbridge.food_bridge_backend.donation_request.model.DonationRequest;
import site.foodbridge.food_bridge_backend.organization.model.Organization;

public interface DonationRequestRepository extends JpaRepository<DonationRequest, UUID> {

    Optional<DonationRequest> findByDoacaoId(UUID idDoacao);

    List<DonationRequest> findByOrganizacao(Organization organizacao);
}
