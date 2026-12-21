package site.foodbridge.backend.common.dto;

import org.springframework.web.multipart.MultipartFile;

public interface CompanyFormDTO {

    String responsibleName();

    String cnpj();

    String phone();

    String email();

    String cep();

    String street();

    String complement();

    String neighborhood();

    String city();

    String password();

    MultipartFile logo();
}
