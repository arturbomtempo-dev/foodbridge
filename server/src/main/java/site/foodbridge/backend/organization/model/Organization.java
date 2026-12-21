package site.foodbridge.backend.organization.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import site.foodbridge.backend.common.model.Company;

@Getter
@Setter
@Entity
@Table(name = "organizations")
public class Organization extends Company {

    @Column(nullable = false, length = 100)
    private String organizationName;

    @Column(nullable = false)
    private Integer foundingYear;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private Cause cause;
}
