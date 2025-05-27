package site.foodbridge.food_bridge_backend.donation_request.model;

import java.time.LocalDateTime;
import java.util.UUID;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import jakarta.persistence.*;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import site.foodbridge.food_bridge_backend.donation.model.Donation;
import site.foodbridge.food_bridge_backend.donor.model.Donor;
import site.foodbridge.food_bridge_backend.organization.model.Organization;

@Entity(name = "solicitacao_doacao")
@Table(name = "solicitacao_doacao")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DonationRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @OneToOne
    @JoinColumn(name = "id_doacao", unique = true, foreignKey = @ForeignKey(name = "fk_solicitacao_doacao"), nullable = true)
    private Donation doacao;

    @ManyToOne
    @JoinColumn(name = "id_doador", nullable = false, foreignKey = @ForeignKey(name = "fk_solicitacao_doador"))
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Donor doador;

    @ManyToOne
    @JoinColumn(name = "id_organizacao", nullable = false, foreignKey = @ForeignKey(name = "fk_solicitacao_organizacao"))
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Organization organizacao;

    @Column(nullable = false)
    private String status;

    @Column(nullable = false)
    private LocalDateTime dataHoraSolicitacao;
}
