package site.foodbridge.backend.donationrequest.repository;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import site.foodbridge.backend.donationrequest.model.DonationRequest;
import site.foodbridge.backend.donationrequest.model.DonationRequestStatus;

public interface DonationRequestRepository extends JpaRepository<DonationRequest, UUID> {

    List<DonationRequest> findByDonationId(UUID donationId);

    List<DonationRequest> findByDonorIdOrderByRequestedAtDesc(UUID donorId);

    List<DonationRequest> findByOrganizationIdOrderByRequestedAtDesc(UUID organizationId);

    List<DonationRequest> findByOrganizationId(UUID organizationId);

    long countByDonorIdAndStatus(UUID donorId, DonationRequestStatus status);

    @Query("""
            select count(distinct request.organization.id) from DonationRequest request
            where request.donor.id = :donorId and request.status = :status
            """)
    long countDistinctOrganizationsByDonorIdAndStatus(
            @Param("donorId") UUID donorId,
            @Param("status") DonationRequestStatus status);

    @Query("""
            select request.organization.cause as cause, count(request) as total from DonationRequest request
            where request.donor.id = :donorId and request.status = :status
            group by request.organization.cause
            """)
    List<CauseCount> countByCauseForDonorAndStatus(
            @Param("donorId") UUID donorId,
            @Param("status") DonationRequestStatus status);
}
