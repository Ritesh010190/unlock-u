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
	const { permissions, rolesList, findPermission, changePermission, activeRoleId } = props;
	const [open, setOpen] = React.useState({ permissionOpen: false, id: 0 });
	const handleTableRowClick = (e: any, id: any) => {
		e.preventDefault();
		e.stopPropagation();
		setOpen({ permissionOpen: id === open.id ? !open.permissionOpen : true, id: id });
	};
	const { t } = useTranslation();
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
														checked={true}
														// indeterminate={checkModuleSelection(roles, list)}
														// onChange={(e) => handlePermissionChange(roles, permission, permissionIndex, roleIndex)}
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
