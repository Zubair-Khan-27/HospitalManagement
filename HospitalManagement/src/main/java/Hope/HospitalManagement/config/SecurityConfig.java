package Hope.HospitalManagement.config;

import Hope.HospitalManagement.security.JwtFilter;

import lombok.RequiredArgsConstructor;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http

                // =========================
                // CSRF
                // =========================
                .csrf(csrf -> csrf.disable())

                // =========================
                // CORS
                // =========================
                .cors(Customizer.withDefaults())

                // =========================
                // SESSION
                // =========================
                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                // =========================
                // AUTHORIZATION
                // =========================
                .authorizeHttpRequests(auth -> auth

                        // =========================
                        // PUBLIC AUTH
                        // =========================
                        .requestMatchers("/api/auth/**")
                        .permitAll()

                        // =========================
                        // USERS
                        // ADMIN ONLY
                        // =========================
                        .requestMatchers( HttpMethod.PUT, "/api/users/**" )
                        .hasRole("ADMIN")

                        // =========================
                        // DOCTORS
                        // =========================

                        // View doctors
                        .requestMatchers(HttpMethod.GET,"/api/doctors/**")
                        .hasAnyRole("ADMIN","DOCTOR","RECEPTIONIST" )

                        // Create doctor
                        .requestMatchers(HttpMethod.POST,"/api/doctors/**" )
                        .hasRole("ADMIN")

                        // Update doctor
                        .requestMatchers(HttpMethod.PUT,"/api/doctors/**" )
                        .hasRole("ADMIN")

                        // Delete doctor
                        .requestMatchers(HttpMethod.DELETE,"/api/doctors/**")
                        .hasRole("ADMIN")

                        // =========================
                        // PATIENTS
                        // =========================

                        // Doctor's assigned patients
                        .requestMatchers(HttpMethod.GET,"/api/patients/my-patients")
                        .hasRole("DOCTOR")

                        // View patients
                        .requestMatchers( HttpMethod.GET,"/api/patients/**")
                        .hasAnyRole("ADMIN","RECEPTIONIST" )

                        // Create patient
                        .requestMatchers( HttpMethod.POST, "/api/patients/**")
                        .hasRole("RECEPTIONIST")

                        // Update patient
                        .requestMatchers(HttpMethod.PUT,"/api/patients/**")
                        .hasRole("ADMIN")

                        // Delete patient
                        .requestMatchers(HttpMethod.DELETE,"/api/patients/**")
                        .hasRole("ADMIN")

                        // =========================
                        // PRESCRIPTIONS
                        // =========================

                        // View prescriptions
                        .requestMatchers(HttpMethod.GET,"/api/prescriptions/**")
                        .hasAnyRole("ADMIN","DOCTOR")

                        // Create prescription
                        .requestMatchers(HttpMethod.POST,"/api/prescriptions/**")
                        .hasAnyRole("ADMIN","DOCTOR" )

                        // Update prescription
                        .requestMatchers(HttpMethod.PUT,"/api/prescriptions/**")
                        .hasAnyRole("ADMIN","DOCTOR")

                        // Delete prescription
                        .requestMatchers(HttpMethod.DELETE,"/api/prescriptions/**")
                        .hasRole("ADMIN")

                        // =========================
                        // EVERYTHING ELSE
                        // =========================
                        .anyRequest()
                        .authenticated()
                )

                // =========================
                // JWT FILTER
                // =========================
                .addFilterBefore(jwtFilter,UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    // =========================
    // AUTHENTICATION MANAGER
    // =========================
    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration)
            throws Exception {

        return configuration.getAuthenticationManager();
    }
}

