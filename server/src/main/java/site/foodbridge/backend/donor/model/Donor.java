package site.foodbridge.backend.donor.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import site.foodbridge.backend.common.model.Company;

@Getter
@Setter
@Entity
@Table(name = "donors")
public class Donor extends Company {

    @Column(nullable = false, length = 100)
    private String companyName;
}
