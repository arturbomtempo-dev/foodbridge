package site.foodbridge.backend.security;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;
import org.springframework.stereotype.Service;
import site.foodbridge.backend.auth.model.AccountType;

@Service
public class JwtTokenService {

    private static final String ROLE_SEPARATOR = "-";

    private final Key signingKey;
    private final JwtProperties properties;

    public JwtTokenService(JwtProperties properties) {
        this.properties = properties;
        this.signingKey = Keys.hmacShaKeyFor(properties.secret().getBytes(StandardCharsets.UTF_8));
    }

    public String generateToken(String email, AccountType accountType) {
        Date issuedAt = new Date();
        Date expiresAt = new Date(issuedAt.getTime() + properties.expiration().toMillis());

        String jwt = Jwts.builder()
                .setSubject(email)
                .claim("role", accountType.getRole())
                .setIssuedAt(issuedAt)
                .setExpiration(expiresAt)
                .signWith(signingKey)
                .compact();

        return jwt + ROLE_SEPARATOR + accountType.getRole();
    }
}
