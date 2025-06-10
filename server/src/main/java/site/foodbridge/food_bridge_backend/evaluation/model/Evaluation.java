package site.foodbridge.food_bridge_backend.evaluation.model;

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

@Entity(name = "avaliacao")
@Table(name = "avaliacao")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Evaluation {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "id_doador", nullable = false, foreignKey = @ForeignKey(name = "fk_avaliacao_doador"))
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Donor doador;

    @ManyToOne
    @JoinColumn(name = "id_organizacao", nullable = false, foreignKey = @ForeignKey(name = "fk_avaliacao_organizacao"))
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Organization organizacao;

    @ManyToOne(optional = true, fetch = FetchType.LAZY)
    @JoinColumn(name = "id_doacao", foreignKey = @ForeignKey(name = "fk_avaliacao_doacao"))
    private Donation doacao;

    @Column(nullable = false)
    private int nota;

    @Column(nullable = false)
    private String feedback;

    @Column(nullable = false)
    private LocalDateTime dataHoraAvaliacao;
}
