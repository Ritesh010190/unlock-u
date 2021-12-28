import React from 'react';

export const checkPermission = (employeePermissions: any, moduleId: any, permissionId: any) => {
	const permission =
		employeePermissions &&
		employeePermissions.filter((item: any) => item.permissionId === permissionId && item.moduleId === moduleId);
	return permission && permission.length;
};

export const adminTabPermission = (employeePermissions: any) => {
	const permission =
		employeePermissions &&
		employeePermissions.filter((item: any) => {
			return (
				(item.permissionId === 6 && item.moduleId === 2) || //view organization permission
				(item.permissionId === 11 && item.moduleId === 3) || //view User permission
				(item.permissionId === 15 && item.moduleId === 4) //view Role permission
			);
		});

	return permission && permission.length;
};
