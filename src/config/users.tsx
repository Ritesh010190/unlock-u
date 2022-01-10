/** users section props */

export const userDataFields = {
    firstName: 'firstName',
    lastName: 'lastName',
    emailId: 'emailId',
    employeeCode: 'employeeCode',
    designation: 'designation',
    reportingTo: 'reportingTo',
    roleId: 'roleId',
    organizationId: 'organizationId',
}
interface userDataProps {
    firstName: string;
    lastName: string;
    emailId: string;
    employeeCode: number;
    designation: string;
    reportingTo: number;
    roleId: number;
    organizationId: number;
}

/** users section const / default values */
export const USER_ROLE_ID = 4;
export const defaultUserData: userDataProps = {
    firstName: '',
    lastName: '',
    emailId: '',
    employeeCode: 0,
    designation: '',
    reportingTo: 0,
    roleId: USER_ROLE_ID,
    organizationId: 0,
};