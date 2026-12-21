package site.foodbridge.backend.donation.repository;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import site.foodbridge.backend.donation.model.Donation;

public interface DonationRepository extends JpaRepository<Donation, UUID> {

    List<Donation> findByDonorId(UUID donorId);

    List<Donation> findByOrganizationId(UUID organizationId);
}
