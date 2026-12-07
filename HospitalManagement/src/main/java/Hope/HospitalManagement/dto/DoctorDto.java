package Hope.HospitalManagement.dto;

import Hope.HospitalManagement.enums.City;
import Hope.HospitalManagement.enums.Department;
import Hope.HospitalManagement.enums.Gender;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DoctorDto {

    private Long doctorId;

    private String username;

    private String name;

    private Integer age;

    private Gender gender;

    private Department department;

    private String specialization;

    private City city;

    private Boolean active;
}