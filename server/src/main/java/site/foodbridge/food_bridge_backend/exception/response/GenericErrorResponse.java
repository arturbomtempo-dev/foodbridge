package site.foodbridge.food_bridge_backend.exception.response;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class GenericErrorResponse {
    private final LocalDateTime timestamp;
    private final int status;
    private final String message;
}
