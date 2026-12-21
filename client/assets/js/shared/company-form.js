const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif'];
const PASSWORD_SPECIAL_CHARACTERS = /[!@#$%^&*(),.?":{}|<>]/;

function minLengthError(value, minLength, message) {
    return value.trim().length < minLength ? message : '';
}

function foundationYearError(year) {
    return !/^\d{4}$/.test(year) || parseInt(year, 10) < 1500
        ? 'O ano de fundação deve ter 4 dígitos e ser no mínimo 1500.'
        : '';
}

function cnpjError(cnpj) {
    return cnpj.length !== 14 ? 'Insira um CNPJ válido (formato: XX.XXX.XXX/XXXX-XX).' : '';
}

function phoneError(phone) {
    return phone.length !== 11
        ? 'Insira um número de telefone válido com DDD (formato: (XX) XXXXX-XXXX).'
        : '';
}

function responsibleNameError(name) {
    return name.trim().length < 5 || !/^[A-Za-zÀ-ÿ\s]+$/.test(name)
        ? 'O nome do responsável deve ter pelo menos 5 caracteres e conter apenas letras e espaços.'
        : '';
}

function imageError(file, isRequired) {
    if (!file) {
        return isRequired ? 'Selecione uma imagem.' : '';
    }

    return ALLOWED_IMAGE_TYPES.includes(file.type)
        ? ''
        : 'Selecione um arquivo de imagem válido (JPEG, PNG ou GIF).';
}

function cepError(cep) {
    return cep.length !== 8 ? 'Insira um CEP válido (formato: XXXXX-XXX).' : '';
}

function passwordError(password, confirmPassword, isRequired) {
    if (!password && !isRequired) {
        return '';
    }

    const isWeak =
        password.length < 8 ||
        !/[A-Za-z]/.test(password) ||
        !/\d/.test(password) ||
        !PASSWORD_SPECIAL_CHARACTERS.test(password);

    if (isWeak) {
        return 'A senha deve ter pelo menos 8 caracteres, incluindo letras, números e caracteres especiais.';
    }

    return password !== confirmPassword ? 'As senhas não coincidem.' : '';
}

function readCompanyFields(form) {
    const field = (id) => form.querySelector(`#${id}`).value;

    return {
        cnpj: onlyDigits(field('cnpj')),
        phone: onlyDigits(field('phone')),
        responsibleName: field('responsible-name'),
        email: field('email'),
        image: form.querySelector('#company-image').files[0],
        cep: onlyDigits(field('cep')),
        street: field('street'),
        complement: field('complement'),
        neighborhood: field('neighborhood'),
        city: field('city'),
        password: field('password'),
        confirmPassword: field('confirm-password'),
    };
}

function validateCompanyFields(company, { nameLabel, requireImage, requirePassword }) {
    return (
        minLengthError(company.name, 3, `${nameLabel} deve ter pelo menos 3 caracteres.`) ||
        (company.yearFounded !== undefined ? foundationYearError(company.yearFounded) : '') ||
        cnpjError(company.cnpj) ||
        phoneError(company.phone) ||
        responsibleNameError(company.responsibleName) ||
        imageError(company.image, requireImage) ||
        cepError(company.cep) ||
        minLengthError(company.street, 5, 'O logradouro deve ter pelo menos 5 caracteres.') ||
        minLengthError(company.neighborhood, 3, 'O bairro deve ter pelo menos 3 caracteres.') ||
        minLengthError(company.city, 3, 'A cidade deve ter pelo menos 3 caracteres.') ||
        passwordError(company.password, company.confirmPassword, requirePassword)
    );
}

function appendCompanyFields(formData, company) {
    formData.append('cnpj', company.cnpj);
    formData.append('phone', company.phone);
    formData.append('responsibleName', company.responsibleName);
    formData.append('email', company.email);
    formData.append('cep', company.cep);
    formData.append('street', company.street);
    formData.append('complement', company.complement);
    formData.append('neighborhood', company.neighborhood);
    formData.append('city', company.city);
    formData.append('password', company.password || '');

    if (company.image) {
        formData.append('logo', company.image);
    }
}

function fillCompanyFields(form, company) {
    const setValue = (id, value) => {
        form.querySelector(`#${id}`).value = value || '';
    };

    setValue('cnpj', formatCNPJ(company.cnpj));
    setValue('phone', formatPhone(company.phone));
    setValue('responsible-name', company.responsibleName);
    setValue('email', company.email);
    setValue('cep', formatCEP(company.cep));
    setValue('street', company.street);
    setValue('complement', company.complement);
    setValue('neighborhood', company.neighborhood);
    setValue('city', company.city);
}
