package Hope.HospitalManagement.controller;

import Hope.HospitalManagement.dto.DoctorDto;
import Hope.HospitalManagement.service.DoctorService;
import Hope.HospitalManagement.util.ApiPaths;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(ApiPaths.Doctor.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class DoctorController {

    private final DoctorService doctorService;

    
    @PostMapping
    public DoctorDto addDoctor(    @RequestBody DoctorDto dto  ) {

        return doctorService.addDoctor(dto);
    }


    @PutMapping("/{id}")
    public DoctorDto updateDoctor( @PathVariable Long id,    @RequestBody DoctorDto dto ) {

        return doctorService.updateDoctor(id, dto);
    }


    @DeleteMapping("/{id}")
    public String deleteDoctor( @PathVariable Long id) {

        doctorService.deleteDoctor(id);

        return "Doctor Deleted Successfully";
    }


    @GetMapping("/{id}")
    public DoctorDto getDoctorById(  @PathVariable Long id) {

        return doctorService.getDoctorById(id);
    }


    @GetMapping
    public List<DoctorDto> getAllDoctors() {

        return doctorService.getAllDoctors();
    }
}