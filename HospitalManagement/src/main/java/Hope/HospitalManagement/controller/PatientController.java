package Hope.HospitalManagement.controller;

import Hope.HospitalManagement.dto.PatientDto;
import Hope.HospitalManagement.entity.Patient;
import Hope.HospitalManagement.service.PatientService;
import Hope.HospitalManagement.util.ApiPaths;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(ApiPaths.Patient.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class PatientController {

    private final PatientService patientService;

    // ==========================
    // ADD PATIENT
    // ==========================
    @PostMapping
    public Patient addPatient(
            @RequestBody PatientDto dto
    ) {
        return patientService.addPatient(dto);
    }

    // ==========================
    // UPDATE PATIENT
    // ==========================
    @PutMapping("/{id}")
    public Patient updatePatient(
            @PathVariable Long id,
            @RequestBody PatientDto dto
    ) {
        return patientService.updatePatient(id, dto);
    }

    // ==========================
    // DELETE PATIENT
    // ==========================
    @DeleteMapping("/{id}")
    public String deletePatient(
            @PathVariable Long id
    ) {
        patientService.deletePatient(id);
        return "Patient Deleted Successfully";
    }

    // ==========================
    // GET PATIENT BY ID
    // ==========================
    @GetMapping("/{id}")
    public Patient getPatientById(
            @PathVariable Long id
    ) {
        return patientService.getPatientById(id);
    }

    // ==========================
    // GET ALL PATIENTS
    // ==========================
    @GetMapping
    public List<Patient> getAllPatients() {
        return patientService.getAllPatients();
    }

    // ==========================
    // DOCTOR'S ASSIGNED PATIENTS
    // ==========================
    @GetMapping("/my-patients")
    public List<Patient> getMyPatients(
            Authentication authentication
    ) {
        return patientService.getMyPatients(
                authentication.getName()
        );
    }
}