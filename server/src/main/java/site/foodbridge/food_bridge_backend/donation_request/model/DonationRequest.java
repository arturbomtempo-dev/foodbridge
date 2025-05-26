package site.foodbridge.food_bridge_backend.donation_request.model;

import java.time.LocalDateTime;
import java.util.UUID;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.persistence.ForeignKey;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import site.foodbridge.food_bridge_backend.donation.model.Donation;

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
    @JoinColumn(name = "id_doacao", nullable = false, unique = true, foreignKey = @ForeignKey(name = "fk_solicitacao_doacao"))
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Donation doacao;

    @Column(nullable = false)
    private String status;

    @Column(nullable = false)
    private LocalDateTime dataHoraSolicitacao;
}