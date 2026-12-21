package site.foodbridge.backend.donationrequest.repository;

import site.foodbridge.backend.organization.model.Cause;

public interface CauseCount {

    Cause getCause();

    long getTotal();
}
