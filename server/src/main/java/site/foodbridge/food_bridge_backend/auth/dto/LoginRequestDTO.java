package site.foodbridge.food_bridge_backend.auth.dto;

public record LoginRequestDTO(String email, String password, String type) {
    
}