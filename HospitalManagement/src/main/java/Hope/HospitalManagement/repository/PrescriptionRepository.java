package Hope.HospitalManagement.repository;

import Hope.HospitalManagement.entity.Patient;
import Hope.HospitalManagement.entity.Prescription;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface PrescriptionRepository 
        extends JpaRepository<Prescription, Long> {


    List<Prescription> findByPatient(Patient patient);

}