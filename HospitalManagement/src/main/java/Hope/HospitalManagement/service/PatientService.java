package Hope.HospitalManagement.service;

import Hope.HospitalManagement.dto.PatientDto;
import Hope.HospitalManagement.entity.Doctor;
import Hope.HospitalManagement.entity.Patient;
import Hope.HospitalManagement.exception.NotFoundException;
import Hope.HospitalManagement.repository.DoctorRepository;
import Hope.HospitalManagement.repository.PatientRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PatientService {

    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;


    // ==========================
    // ADD PATIENT
    // ==========================

    public Patient addPatient(PatientDto dto) {

        Doctor doctor =doctorRepository.findById(dto.getDoctorId())
                .orElseThrow(() -> new NotFoundException("Doctor Not Found")  );

        Patient patient = new Patient();

        patient.setFirstName(dto.getFirstName());
        patient.setLastName(dto.getLastName());
        patient.setAge(dto.getAge());
        patient.setGender(dto.getGender());
        patient.setAddress(dto.getAddress());
        patient.setCity(dto.getCity());
        patient.setDisease(dto.getDisease());
        patient.setAppointmentDate(dto.getAppointmentDate());

        patient.setDoctor(doctor);
        patient.setActive(true);

        return patientRepository.save(patient);
    }


    // ==========================
    // UPDATE PATIENT
    // ==========================

    public Patient updatePatient(  Long id, PatientDto dto ) {

        Patient patient =patientRepository.findById(id)
                .orElseThrow(() ->
                        new NotFoundException("Patient Not Found")
                );

        Doctor doctor =
                doctorRepository.findById(dto.getDoctorId())
                .orElseThrow(() ->
                        new NotFoundException("Doctor Not Found")
                );

        patient.setFirstName(dto.getFirstName());
        patient.setLastName(dto.getLastName());
        patient.setAge(dto.getAge());
        patient.setGender(dto.getGender());
        patient.setAddress(dto.getAddress());
        patient.setCity(dto.getCity());
        patient.setDisease(dto.getDisease());
        patient.setAppointmentDate(dto.getAppointmentDate());

        patient.setDoctor(doctor);

        return patientRepository.save(patient);
    }


    // ==========================
    // DELETE PATIENT
    // ==========================

    public void deletePatient(Long id) {

        Patient patient =
                patientRepository.findById(id)
                .orElseThrow(() ->
                        new NotFoundException("Patient Not Found")
                );

        patientRepository.delete(patient);
    }


    // ==========================
    // GET BY ID
    // ==========================

    public Patient getPatientById(Long id) {

        return patientRepository.findById(id)
                .orElseThrow(() ->
                        new NotFoundException("Patient Not Found")
                );
    }


    // ==========================
    // GET ALL
    // ==========================

    public List<Patient> getAllPatients() {

        return patientRepository.findAll();
    }


    // ==========================
    // GET DOCTOR'S PATIENTS
    // ==========================

    public List<Patient> getMyPatients(String username) {

        Doctor doctor = doctorRepository.findByUsername(username).orElseThrow(() ->
                        new NotFoundException("Doctor Not Found")
                );

        return patientRepository.findByDoctor(doctor);
    }
}