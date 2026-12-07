package Hope.HospitalManagement.controller;

import Hope.HospitalManagement.entity.User;
import Hope.HospitalManagement.enums.Role;
import Hope.HospitalManagement.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin("*")
public class UserController {

    private final UserService userService;

    @PutMapping("/{id}/role")
    public User changeRole(   @PathVariable Long id,     @RequestParam Role role) {
        return userService.changeRole(id, role);
    }
}