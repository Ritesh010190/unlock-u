import * as React from 'react';
import { Fragment } from 'react';
import {
	Box,
	Checkbox,
	Collapse,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Typography,
} from '@material-ui/core';
import '../styles/rolesPage.scss';
import { RoleCard } from './RoleCard';
import { RightArrowIcon } from '../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
export const RoleListing: React.FC<any> = (props) => {
<<<<<<< HEAD
	const { permissions, rolesList, findPermission, changePermission, handleModulePermissionChange } = props;
=======
	const { permissions, rolesList, findPermission, changePermission, activeRoleId } = props;
>>>>>>> 2565f06103b0a5845de9edb8a97874ed9deccad8
	const [open, setOpen] = React.useState({ permissionOpen: false, id: 0 });
	const handleTableRowClick = (e: any, id: any) => {
		e.preventDefault();
		e.stopPropagation();
		setOpen({ permissionOpen: id === open.id ? !open.permissionOpen : true, id: id });
	};
<<<<<<< HEAD

	const findModuleClass = (roles: any, moduleId: any) => {
		const modulePermission =
			roles && roles.permissions && roles.permissions.filter((item: any) => item.moduleId === moduleId);
		const permissionCount = modulePermission && modulePermission.length;

		if (permissionCount > 0) {
			const checked = modulePermission && modulePermission.filter((item: any) => item.isActive);
			return checked.length === permissionCount ? 'checked' : checked.length > 0 ? 'notChecked' : 'partiallyChecked';
		}

		return `notChecked`;
	};
=======
	const { t } = useTranslation();
>>>>>>> 2565f06103b0a5845de9edb8a97874ed9deccad8
	return (
		<Fragment>
			{permissions.length > 0 && rolesList && rolesList.length > 0 && (
				<TableContainer className='roles-listing'>
					<Table stickyHeader aria-label='collapsible table'>
						<TableHead>
							<TableRow>
								<TableCell align='center'>
									<Box className='cell-wrap'>
										<Typography variant='subtitle2'>{t('PermissionsText')}</Typography>
									</Box>
								</TableCell>
								{rolesList.map((row: any, index: any) => (
									<TableCell
										align='center'
										key={index}
										className={`${row.roleId === activeRoleId ? 'activerole' : ''}`}
									>
										<Box className='cell-wrap' id={`role-card-${row.roleId}`}>
											<RoleCard
												{...props}
												role={row}
												roleDetail={row}
												isDefault={row.isDefault}
												updateRoleName={props.updateRoleName}
											/>
										</Box>
									</TableCell>
								))}
							</TableRow>
						</TableHead>
						<TableBody>
							{permissions.map((permission: any, permissionIndex: any) => (
								<Fragment key={permissionIndex}>
									<TableRow
										hover
										onClick={(e) => handleTableRowClick(e, permission.moduleId)}
										className={`${open.permissionOpen && open.id === permission.moduleId ? 'expandRow' : ''}`}
									>
										<TableCell>
											<Box className='cell-wrap'>
												<Typography variant='body1'>{permission.moduleName}</Typography>
												<Typography variant='subtitle2' className='subtitle3'>
													{permission.description}
												</Typography>
												<Box className={'rotate-arrow'}>
													<RightArrowIcon />
												</Box>
											</Box>
										</TableCell>
										{rolesList.map((roles: any, roleIndex: any) => (
											<TableCell key={roleIndex} className={`${roles.roleId === activeRoleId ? 'activerole' : ''}`}>
												<Box className='cell-wrap'>
													<Checkbox
														aria-label='Permission Checkbox'
														key={permission.moduleId}
														className={findModuleClass(roles, permission.moduleId)}
														checked={roles[`module-${permission.moduleId}-${roles.roleId}`]}
														name={`module-${permission.moduleId}-${roles.roleId}`}
														// indeterminate={checkModuleSelection(roles, list)}
														onChange={(e) => handleModulePermissionChange(e, permissionIndex, roleIndex, roles.roleId)}
													/>
												</Box>
											</TableCell>
										))}
									</TableRow>
									<TableRow>
										<TableCell colSpan={rolesList.length + 1}>
											<Table>
												<Collapse
													in={open.permissionOpen && open.id === permission.moduleId}
													timeout='auto'
													unmountOnExit
												>
													{permission.permissions.length &&
														permission.permissions.map((subPermission: any, subPermissionIndex: any) => (
															<TableRow key={subPermissionIndex}>
																<TableCell>
																	<Box className='cell-wrap'>
																		<Typography variant='body1'>{subPermission.permissionName}</Typography>
																	</Box>
																</TableCell>
																{rolesList.map((role: any, index: any) => (
																	<TableCell align='center' key={index}>
																		<Box className='cell-wrap'>
																			<Checkbox
																				// disabled={role.isEditable}
																				checked={
																					findPermission(role, subPermission.permissionId) || role.permissionChanged
																				}
																				name={`${subPermissionIndex.permissionId}-${role.roleId}`}
																				onChange={(e) =>
																					changePermission(
																						e,
																						role,
																						subPermission,
																						index,
																						findPermission(role, subPermission.permissionId)
																					)
																				}
<<<<<<< HEAD
																				className={
																					findPermission(role, subPermission.permissionId) || role.permissionChanged
																						? 'checked'
																						: 'notChecked'
																				}
=======
>>>>>>> 2565f06103b0a5845de9edb8a97874ed9deccad8
																			/>
																		</Box>
																	</TableCell>
																))}
															</TableRow>
														))}
												</Collapse>
											</Table>
										</TableCell>
									</TableRow>
								</Fragment>
							))}
						</TableBody>
					</Table>
				</TableContainer>
			)}
		</Fragment>
	);
};
