/** users section props */

import { USER_ROLE_ID } from '../../../config/users';

export const userDataFields = {
	firstName: 'firstName',
	lastName: 'lastName',
	emailId: 'emailId',
	employeeCode: 'employeeCode',
	designation: 'designation',
	reportingTo: 'reportingTo',
	roleId: 'roleId',
	teamId: 'teamId',
};

export interface UserDataProps {
	firstName: string;
	lastName: string;
	emailId: string;
	employeeCode: string;
	designation: string;
	reportingTo: number;
	roleId: number;
	teamId: number;
}

/** users section const / default values */
export const defaultUserData: UserDataProps = {
	firstName: '',
	lastName: '',
	emailId: '',
	employeeCode: '',
	designation: '',
	reportingTo: 0,
	roleId: USER_ROLE_ID,
	teamId: 0,
};

export const userDataRequiredFields = ['firstName', 'lastName', 'emailId', 'designation', 'roleId', 'teamId'];

export const prepareApiPayload = (payload: any): UserDataProps => {
	let createUserPayload: UserDataProps = defaultUserData;
	createUserPayload.firstName = payload.firstName;
	createUserPayload.lastName = payload.lastName;
	createUserPayload.emailId = payload.emailId;
	createUserPayload.employeeCode = payload.employeeCode;
	createUserPayload.designation = payload.designation;
	createUserPayload.roleId = payload.roleId;
	if (payload.reportingTo && payload.reportingTo.length > 0) {
		createUserPayload.reportingTo = payload.reportingTo[0].value;
	}
	if (payload.teamId && payload.teamId.length > 0) {
		createUserPayload.teamId = payload.teamId[0].value;
	}
	return createUserPayload;
};

export const prepareAddAnotherFormData = (formData: any) => {
	let formDefaultData = defaultUserData;
	formDefaultData.designation = formData.designation;
	formDefaultData.teamId = formData.teamId;
	formDefaultData.roleId = formData.roleId;
	return formDefaultData;
};
