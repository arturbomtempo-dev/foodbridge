package site.foodbridge.food_bridge_backend.donation.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import site.foodbridge.food_bridge_backend.donor.model.Donor;
import site.foodbridge.food_bridge_backend.organization.model.Organization;

import java.time.LocalDate;
import java.util.UUID;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

@Entity(name = "doacao")
@Table(name = "doacao")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Donation {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @NotBlank
    @Column(nullable = false)
    private String tituloAnuncio;

    @Column(nullable = false)
    private LocalDate dataFabricacao;

    @Column(nullable = false)
    private LocalDate dataValidade;

    @Min(1)
    @Column(nullable = false)
    private int quantidade;

    private String urlImagem;

    @Column(nullable = false)
    private boolean disponivel = true;

    @ManyToOne
    @JoinColumn(name = "id_doador", nullable = false, foreignKey = @ForeignKey(name = "fk_doacao_doador"))
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Donor doador;

    @ManyToOne
    @JoinColumn(name = "organizacao_id", nullable = true, foreignKey = @ForeignKey(name = "fk_doacao_organizacao"))
    private Organization organizacao;
}
