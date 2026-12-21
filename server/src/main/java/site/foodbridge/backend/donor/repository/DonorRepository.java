package site.foodbridge.backend.donor.repository;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import site.foodbridge.backend.donor.model.Donor;

public interface DonorRepository extends JpaRepository<Donor, UUID> {

    Optional<Donor> findByEmail(String email);
}
