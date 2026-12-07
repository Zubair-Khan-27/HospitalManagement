package Hope.HospitalManagement.util;

public final class ApiPaths {

    private ApiPaths() {
    }


    public static final class Auth {

        public static final String BASE = "/api/auth";
    }


    public static final class Doctor {

        public static final String BASE ="/api/doctors";
    }


    public static final class Patient {

        public static final String BASE ="/api/patients";
    }


    public static final class Prescription {

        public static final String BASE ="/api/prescriptions";
    }
}