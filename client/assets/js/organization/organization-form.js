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
    formData.append('nomeOrganizacao', organization.name);
    formData.append('anoFundacao', organization.yearFounded);
    formData.append('causa', organization.cause);
}
