package site.foodbridge.food_bridge_backend.security.authentication;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import site.foodbridge.food_bridge_backend.common.company.model.Company;
import site.foodbridge.food_bridge_backend.donor.model.Donor;
import site.foodbridge.food_bridge_backend.organization.model.Organization;

import java.security.Key;
import java.util.Date;

@Service
public class JwtTokenService {

    private final Key secretKey = Keys.secretKeyFor(SignatureAlgorithm.HS256);

    public String generateToken(Company company) {
        String role = "ROLE_COMPANY";
        String subject = "company";

        if (company instanceof Donor) {
            role = "ROLE_DONOR";
            subject = ((Donor) company).getEmail();
        } else if (company instanceof Organization) {
            role = "ROLE_ORGANIZATION";
            subject = ((Organization) company).getEmail();
        }

        Date now = new Date();
        Date expiry = new Date(now.getTime() + 3600 * 1000);

        String jwt = Jwts.builder()
                .setSubject(subject)
                .claim("role", role)
                .setIssuedAt(now)
                .setExpiration(expiry)
                .signWith(secretKey)
                .compact();

        return jwt + "-" + role;
    }
}
