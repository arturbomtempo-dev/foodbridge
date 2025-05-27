package site.foodbridge.food_bridge_backend.donation.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.foodbridge.food_bridge_backend.donation.model.Donation;
import site.foodbridge.food_bridge_backend.organization.model.Organization;

import java.util.List;
import java.util.UUID;

public interface DonationRepository extends JpaRepository<Donation, UUID> {

    List<Donation> findByDoadorId(UUID doadorId);

    List<Donation> findByOrganizacao(Organization organizacao);
}
