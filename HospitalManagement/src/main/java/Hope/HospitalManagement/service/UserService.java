package Hope.HospitalManagement.service;

import Hope.HospitalManagement.entity.User;
import Hope.HospitalManagement.enums.Role;
import Hope.HospitalManagement.exception.NotFoundException;
import Hope.HospitalManagement.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public User changeRole(Long id, Role role) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->new NotFoundException("User Not Found"));

        user.setRole(role);

        return userRepository.save(user);
    }
}