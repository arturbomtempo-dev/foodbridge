package site.foodbridge.backend.donationrequest.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;
import site.foodbridge.backend.donation.model.Donation;
import site.foodbridge.backend.donor.model.Donor;
import site.foodbridge.backend.organization.model.Organization;

@Getter
@Setter
@Entity
@Table(name = "donation_requests")
public class DonationRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "donation_id")
    private Donation donation;

    @ManyToOne(optional = false)
    @JoinColumn(name = "donor_id", nullable = false)
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Donor donor;

    @ManyToOne
    @JoinColumn(name = "organization_id")
    private Organization organization;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private DonationRequestStatus status;

    @Column(nullable = false)
    private LocalDateTime requestedAt;
}
