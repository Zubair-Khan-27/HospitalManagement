package Hope.HospitalManagement.repository;

import Hope.HospitalManagement.entity.Doctor;
import Hope.HospitalManagement.entity.Patient;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PatientRepository
        extends JpaRepository<Patient, Long> {

    List<Patient> findByDoctor(Doctor doctor);
}