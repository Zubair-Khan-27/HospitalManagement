package Hope.HospitalManagement.service;

import Hope.HospitalManagement.dto.PrescriptionDto;
import Hope.HospitalManagement.entity.Doctor;
import Hope.HospitalManagement.entity.Patient;
import Hope.HospitalManagement.entity.Prescription;
import Hope.HospitalManagement.exception.NotFoundException;
import Hope.HospitalManagement.repository.DoctorRepository;
import Hope.HospitalManagement.repository.PatientRepository;
import Hope.HospitalManagement.repository.PrescriptionRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PrescriptionService {

    private final PrescriptionRepository prescriptionRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;


    // ==========================
    // ADD PRESCRIPTION
    // ==========================

    public Prescription addPrescription(PrescriptionDto dto,Authentication authentication) {

        Patient patient = patientRepository.findById(dto.getPatientId())
                .orElseThrow(() ->
                        new NotFoundException("Patient Not Found")
                );

        // ADMIN can add for anyone
        if (!isAdmin(authentication)) {

            Doctor doctor = getDoctor(authentication);

            if (patient.getDoctor() == null ||!patient.getDoctor().getDoctorId().equals(doctor.getDoctorId())) {

                throw new RuntimeException(
                        "This patient is not assigned to you"
                );
            }
        }

        Prescription prescription = new Prescription();

        prescription.setMedicineName(dto.getMedicineName());
        prescription.setDosage(dto.getDosage());
        prescription.setDuration(dto.getDuration());
        prescription.setNotes(dto.getNotes());
        prescription.setPrescriptionDate(LocalDate.now());
        prescription.setActive(true);
        prescription.setPatient(patient);

        return prescriptionRepository.save(prescription);
    }


    // ==========================
    // ADMIN - GET ALL
    // ==========================

    public List<Prescription> getAllPrescriptions() {

        return prescriptionRepository.findAll();
    }


    // ==========================
    // GET PATIENT PRESCRIPTIONS
    // ==========================

    public List<Prescription> getPatientPrescriptions( Long patientId,  Authentication authentication) {

        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() ->
                        new NotFoundException("Patient Not Found")
                );

        // ADMIN can view anyone
        if (!isAdmin(authentication)) {

            Doctor doctor = getDoctor(authentication);

            if (patient.getDoctor() == null ||!patient.getDoctor().getDoctorId()  .equals(doctor.getDoctorId())) {

                throw new RuntimeException(
                        "This patient is not assigned to you"
                );
            }
        }

        return prescriptionRepository.findByPatient(patient);
    }


    // ==========================
    // UPDATE PRESCRIPTION
    // ==========================

    public Prescription updatePrescription(  Long id,PrescriptionDto dto,  Authentication authentication) {

        Prescription prescription = prescriptionRepository.findById(id)
                        .orElseThrow(() ->
                                new NotFoundException(  "Prescription Not Found" )
                        );

        Patient patient = prescription.getPatient();

        // ADMIN can update anyone
        if (!isAdmin(authentication)) {

            Doctor doctor = getDoctor(authentication);

            if (patient.getDoctor() == null || !patient.getDoctor().getDoctorId() .equals(doctor.getDoctorId())) {

                throw new RuntimeException(
                        "This patient is not assigned to you"
                );
            }
        }

        prescription.setMedicineName(dto.getMedicineName());
        prescription.setDosage(dto.getDosage());
        prescription.setDuration(dto.getDuration());
        prescription.setNotes(dto.getNotes());

        return prescriptionRepository.save(prescription);
    }


    // ==========================
    // CHECK ADMIN
    // ==========================

    private boolean isAdmin(Authentication authentication) {

        return authentication.getAuthorities()
                .stream()
                .anyMatch(a ->
                        a.getAuthority().equals("ROLE_ADMIN")
                );
    }


    // ==========================
    // GET LOGGED-IN DOCTOR
    // ==========================

    private Doctor getDoctor(Authentication authentication) {

        return doctorRepository .findByUsername(authentication.getName()) .orElseThrow(() ->
                        new NotFoundException("Doctor Not Found" )
                );
    }
}
