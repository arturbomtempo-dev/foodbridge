package site.foodbridge.food_bridge_backend.security.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.POST, "/auth/login").permitAll()
                        .requestMatchers(HttpMethod.GET, "/doadores").permitAll()
                        .requestMatchers(HttpMethod.GET, "/doadores/{id}").permitAll()
                        .requestMatchers(HttpMethod.POST, "/doadores").permitAll()
                        .requestMatchers(HttpMethod.GET, "/organizacoes").permitAll()
                        .requestMatchers(HttpMethod.GET, "/organizacoes/{id}").permitAll()
                        .requestMatchers(HttpMethod.GET, "/organizacoes/{id}/logo").permitAll()
                        .requestMatchers(HttpMethod.GET, "/organizacoes/{email}/email").permitAll()
                        .requestMatchers(HttpMethod.POST, "/organizacoes").permitAll()
                        .requestMatchers(HttpMethod.GET, "/auth/reset-password").permitAll()
                        // .requestMatchers(HttpMethod.PATCH,
                        // "/solicitacoes/{idSolicitacao}/aceitar").permitAll()
                        .anyRequest().permitAll());

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(Arrays.asList("http://127.0.0.1:5500"));
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        config.setAllowedHeaders(Arrays.asList("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
