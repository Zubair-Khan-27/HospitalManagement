package Hope.HospitalManagement.dto;

import Hope.HospitalManagement.enums.City;
import Hope.HospitalManagement.enums.Gender;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PatientDto {

    private Long patientId;

    private String firstName;

    private String lastName;

    private Integer age;

    private Gender gender;

    private String address;

    private City city;

    private String disease;

    private LocalDate appointmentDate;

    private Long doctorId;
}