package site.foodbridge.backend.auth.model;

public enum AccountType {

    DONOR,
    ORGANIZATION;

    public String getRole() {
        return "ROLE_" + name();
    }
}
