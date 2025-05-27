package site.foodbridge.food_bridge_backend.donor.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import site.foodbridge.food_bridge_backend.common.company.model.Company;

@Entity(name = "doador")
@Table(name = "doador")
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class Donor extends Company {

    @Column(nullable = false, length = 100)
    private String nomeEmpresa;
}
