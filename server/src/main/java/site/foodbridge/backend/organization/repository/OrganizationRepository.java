package site.foodbridge.backend.organization.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import site.foodbridge.backend.organization.model.Cause;
import site.foodbridge.backend.organization.model.Organization;

public interface OrganizationRepository extends JpaRepository<Organization, UUID> {

    Optional<Organization> findByEmail(String email);

    @Query("select distinct o.cause from Organization o")
    List<Cause> findDistinctCauses();
}
