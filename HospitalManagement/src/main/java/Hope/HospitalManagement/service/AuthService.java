package Hope.HospitalManagement.service;

import Hope.HospitalManagement.dto.LoginRequest;
import Hope.HospitalManagement.dto.LoginResponse;
import Hope.HospitalManagement.dto.RegisterRequest;
import Hope.HospitalManagement.entity.User;
import Hope.HospitalManagement.enums.Role;
import Hope.HospitalManagement.repository.UserRepository;
import Hope.HospitalManagement.security.JwtUtil;

import lombok.RequiredArgsConstructor;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final AuthenticationManager authenticationManager;

    private final JwtUtil jwtUtil;


    // ==========================
    // REGISTER
    // ==========================

    public String register(RegisterRequest request) {

        if (userRepository.existsByUsername(request.getUsername())) {

            throw new RuntimeException(  "Username already exists."  );
        }

        User user = User.builder()

                .name(request.getName())

                .username(request.getUsername())

                .password(passwordEncoder.encode(  request.getPassword() ) )

                // DEFAULT ROLE
                .role(Role.RECEPTIONIST)

                .build();

        userRepository.save(user);

        return "User Registered Successfully";
    }


    // ==========================
    // LOGIN
    // ==========================

    public LoginResponse login(LoginRequest request) {

        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken( request.getUsername(), request.getPassword())   );

        User user =userRepository.findByUsername(  request.getUsername() )
                .orElseThrow(() ->new RuntimeException(    "Invalid Username") );

        String token =jwtUtil.generateToken(user.getUsername(),user.getRole().name());

        return LoginResponse.builder()

                .token(token)

                .username(user.getUsername())

                .role(user.getRole().name())

                .build();
    }
}