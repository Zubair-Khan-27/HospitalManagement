package Hope.HospitalManagement.prescription;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PrescriptionDto {

    private Long prescriptionId;

    private String medicineName;

    private String dosage;

    private Integer duration;

    private String notes;

    private LocalDate prescriptionDate;

    private Long patientId;
}