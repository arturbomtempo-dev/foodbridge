function readOrganizationFields(form) {
    return {
        ...readCompanyFields(form),
        name: form.querySelector('#organization-name').value,
        yearFounded: form.querySelector('#year-founded').value,
        cause: form.querySelector('input[name="cause"]:checked')?.value,
    };
}

function appendOrganizationFields(formData, organization) {
    appendCompanyFields(formData, organization);
    formData.append('organizationName', organization.name);
    formData.append('foundingYear', organization.yearFounded);
    formData.append('cause', organization.cause);
}
