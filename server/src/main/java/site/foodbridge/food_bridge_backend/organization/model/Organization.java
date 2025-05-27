package site.foodbridge.food_bridge_backend.organization.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import site.foodbridge.food_bridge_backend.common.company.model.Company;

@Entity(name = "organizacao")
@Table(name = "organizacao")
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class Organization extends Company {
    
    @Column(nullable = false, length = 100)
    private String nomeOrganizacao;

    @Column(nullable = false, length = 4)
    @Min(1500)
    private int anoFundacao;

    @Column(nullable = false, length = 50)
    private String causa;
}
