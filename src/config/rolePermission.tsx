import React from 'react';

export const checkPermission = (employeePermissions: any, permissionId: any) => {
	const permission =
		employeePermissions && employeePermissions.filter((item: any) => item.permissionId === permissionId);
	return permission && permission.length;
};

export const adminTabPermission = (employeePermissions: any) => {
	const permission =
		employeePermissions &&
		employeePermissions.filter((item: any) => {
			return (
				item.permissionId === 6 || //view organization permission
				item.permissionId === 11 || //view User permission
				item.permissionId === 15 //view Role permission
			);
		});

	return permission && permission.length;
};
