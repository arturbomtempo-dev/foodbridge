package site.foodbridge.backend.common.mapper;

import site.foodbridge.backend.common.dto.CompanyFormDTO;
import site.foodbridge.backend.common.model.Company;

public final class CompanyMapper {

    private CompanyMapper() {
    }

    public static void copyFormFields(CompanyFormDTO form, Company company) {
        company.setResponsibleName(form.responsibleName());
        company.setCnpj(form.cnpj());
        company.setPhone(form.phone());
        company.setEmail(form.email());
        company.setCep(form.cep());
        company.setStreet(form.street());
        company.setComplement(form.complement());
        company.setNeighborhood(form.neighborhood());
        company.setCity(form.city());
    }
}
