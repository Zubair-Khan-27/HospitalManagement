package Hope.HospitalManagement.controller;

import Hope.HospitalManagement.dto.PrescriptionDto;
import Hope.HospitalManagement.entity.Prescription;
import Hope.HospitalManagement.service.PrescriptionService;
import Hope.HospitalManagement.util.ApiPaths;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(ApiPaths.Prescription.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class PrescriptionController {

    private final PrescriptionService prescriptionService;

    // ==========================
    // ADD PRESCRIPTION
    // ==========================
    @PostMapping
    public Prescription addPrescription( @RequestBody PrescriptionDto dto, Authentication authentication ) {

        return prescriptionService.addPrescription( dto, authentication );
    }

    // ==========================
    // GET ALL PRESCRIPTIONS
    // ADMIN
    // ==========================
    @GetMapping
    public List<Prescription> getAllPrescriptions() {

        return prescriptionService.getAllPrescriptions();
    }

    // ==========================
    // GET PATIENT PRESCRIPTIONS
    // ==========================
    @GetMapping("/patient/{patientId}")
    public List<Prescription> getPatientPrescriptions(  @PathVariable Long patientId, Authentication authentication ) {

        return prescriptionService.getPatientPrescriptions( patientId, authentication );
    }

    // ==========================
    // UPDATE PRESCRIPTION
    // ==========================
    @PutMapping("/{id}")
    public Prescription updatePrescription(@PathVariable Long id, @RequestBody PrescriptionDto dto, Authentication authentication  ) 
    {

             return prescriptionService.updatePrescription( id, dto, authentication );
    }
}