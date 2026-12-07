package Hope.HospitalManagement.service;

import Hope.HospitalManagement.dto.DoctorDto;
import Hope.HospitalManagement.entity.Doctor;
import Hope.HospitalManagement.exception.NotFoundException;
import Hope.HospitalManagement.repository.DoctorRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DoctorService {

    private final DoctorRepository doctorRepository;


    // CREATE
    public DoctorDto addDoctor(DoctorDto dto) {

        Doctor doctor = new Doctor();

        doctor.setUsername(dto.getUsername());
        doctor.setName(dto.getName());
        doctor.setAge(dto.getAge());
        doctor.setGender(dto.getGender());
        doctor.setDepartment(dto.getDepartment());
        doctor.setSpecialization(dto.getSpecialization());
        doctor.setCity(dto.getCity());

        doctor.setActive(true);

        Doctor saved =doctorRepository.save(doctor);

        return convertDto(saved);
    }


    // UPDATE
    public DoctorDto updateDoctor( Long id,  DoctorDto dto) {

        Doctor doctor =doctorRepository.findById(id)
                .orElseThrow(() ->
                        new NotFoundException(  "Doctor Not Found")
                );

        doctor.setUsername(dto.getUsername());
        doctor.setName(dto.getName());
        doctor.setAge(dto.getAge());
        doctor.setGender(dto.getGender());
        doctor.setDepartment(dto.getDepartment());
        doctor.setSpecialization(dto.getSpecialization());
        doctor.setCity(dto.getCity());

        Doctor updated =doctorRepository.save(doctor);

        return convertDto(updated);
    }


    // DELETE
    public void deleteDoctor(Long id) {

        Doctor doctor =doctorRepository.findById(id) .orElseThrow(() -> new NotFoundException( "Doctor Not Found" ));

        doctorRepository.delete(doctor);
    }


    // GET BY ID
    public DoctorDto getDoctorById(Long id) {

        Doctor doctor =doctorRepository.findById(id) .orElseThrow(() ->
                        new NotFoundException(  "Doctor Not Found")  );

        return convertDto(doctor);
    }


    // GET ALL
    public List<DoctorDto> getAllDoctors() {
        
        return doctorRepository.findAll()
                .stream()
                .map(this::convertDto)
                .toList();
    }


    // ENTITY -> DTO
    private DoctorDto convertDto( Doctor doctor ) {

        DoctorDto dto = new DoctorDto();

        dto.setDoctorId(doctor.getDoctorId());
        dto.setUsername(doctor.getUsername());
        dto.setName(doctor.getName());
        dto.setAge(doctor.getAge());
        dto.setGender(doctor.getGender());
        dto.setDepartment(doctor.getDepartment());
        dto.setSpecialization( doctor.getSpecialization() );
        dto.setCity(doctor.getCity());
        dto.setActive(doctor.getActive());

        return dto;
    }
}