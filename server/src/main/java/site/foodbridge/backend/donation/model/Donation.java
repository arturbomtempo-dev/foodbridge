package site.foodbridge.backend.donation.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDate;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;
import site.foodbridge.backend.donor.model.Donor;
import site.foodbridge.backend.organization.model.Organization;

@Getter
@Setter
@Entity
@Table(name = "donations")
public class Donation {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private LocalDate manufacturingDate;

    @Column(nullable = false)
    private LocalDate expirationDate;

    @Column(nullable = false)
    private Integer quantity;

    private String imagePath;

    @Column(nullable = false)
    private boolean available = true;

    @ManyToOne(optional = false)
    @JoinColumn(name = "donor_id", nullable = false)
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Donor donor;

    @ManyToOne
    @JoinColumn(name = "organization_id")
    private Organization organization;
}
