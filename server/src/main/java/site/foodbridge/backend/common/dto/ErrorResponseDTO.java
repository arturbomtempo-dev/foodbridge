package site.foodbridge.backend.common.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.LocalDateTime;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_EMPTY)
public record ErrorResponseDTO(LocalDateTime timestamp, int status, String message, List<String> errors) {

    public static ErrorResponseDTO of(int status, String message) {
        return new ErrorResponseDTO(LocalDateTime.now(), status, message, List.of());
    }

    public static ErrorResponseDTO of(int status, String message, List<String> errors) {
        return new ErrorResponseDTO(LocalDateTime.now(), status, message, errors);
    }
}
