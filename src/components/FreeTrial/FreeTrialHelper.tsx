

export const freeTrialDataFields = {
	firstName: 'firstName',
	lastName: 'lastName',
	businessEmail: 'businessEmail',
	businessName: 'businessName',
	businessDomainName: 'businessDomainName',
	password: 'password',
};

export interface FreeTrialDataProps {
	firstName: string;
	lastName: string;
	businessEmail: string;
	businessName: string;
	businessDomainName: string;
	password: string;
}

export const defaultFreeTrialData: FreeTrialDataProps = {
    firstName: '',
	lastName: '',
	businessEmail: '',
	businessName: '',
	businessDomainName: '',
	password: '',
}

export const FreeTrialRequiredFieldsErrorMsg: any = {
    firstName: 'firstNameRequired',
	lastName: 'lastNameRequired',
	businessEmail: 'businessEmailRequired',
	businessName: 'businessNameRequired',
	businessDomainName: 'businessDomainNameRequired',
	password: 'passwordRequired',
    emailIdInvalid: '',
    domainExists: '',
}

export const isFieldValid = (field: string, fieldValue: any, t: any): string => {
    switch (field) {
        case freeTrialDataFields.firstName:
        case freeTrialDataFields.lastName:
        case freeTrialDataFields.businessEmail:
        case freeTrialDataFields.businessName:
        case freeTrialDataFields.businessDomainName:
        case freeTrialDataFields.password:
            if (fieldValue.trim() === '') {
                return t(FreeTrialRequiredFieldsErrorMsg[field]);
            }
        default:
            return '';
    }
}

export const prepareApiPayload = (payload: any): FreeTrialDataProps => {
    let createFreeTrialPayload: FreeTrialDataProps = Object.assign({}, defaultFreeTrialData);
    createFreeTrialPayload.firstName = payload.firstName;
    createFreeTrialPayload.lastName = payload.lastName;
    createFreeTrialPayload.businessEmail = payload.businessEmail;
    createFreeTrialPayload.businessName = payload.businessName;
    createFreeTrialPayload.businessDomainName = payload.businessDomainName;
    createFreeTrialPayload.password = payload.password;
    return createFreeTrialPayload;
}

