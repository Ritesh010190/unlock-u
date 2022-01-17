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
	Tooltip,
	Typography,
} from '@material-ui/core';
import '../styles/rolesPage.scss';
import { RoleCard } from './RoleCard';
import { EmojiDoneIcon, RightArrowIcon } from './../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import { makeStyles } from '@material-ui/core/styles';
import { CheckedIcon, PartialCheckedIcon, UnCheckedIcon } from './../svg/formElementIcons';

const useStyles = makeStyles(() => ({
	root: {
		'&& .custom-checked': {
			'& span': {
				'& svg': {
					'& path': {
						d:
							'M4 0C1.79086 0 0 1.79086 0 4V12C0 14.2091 1.79086 16 4 16H12C14.2091 16 16 14.2091 16 12V4C16 1.79086 14.2091 0 12 0H4ZM3.1571 8.35628L6.6437 11.8429C6.85317 12.0524 7.1928 12.0524 7.40229 11.8429L13.5709 5.67428C13.7804 5.46479 13.7804 5.12516 13.5709 4.91569L12.8123 4.1571C12.6029 3.94763 12.2632 3.94763 12.0537 4.1571L7.023 9.18782L4.67426 6.8391C4.46479 6.62961 4.12514 6.62961 3.91567 6.8391L3.1571 7.59769C2.94763 7.80718 2.94763 8.14681 3.1571 8.35628Z',
						fill: '#39A3FA',
					},
				},
			},
		},
		'&& .not-checked': {
			'& span': {
				'& svg': {
					'& path': {
						d:
							'M0 4C0 1.79086 1.79086 0 4 0H12C14.2091 0 16 1.79086 16 4V12C16 14.2091 14.2091 16 12 16H4C1.79086 16 0 14.2091 0 12V4ZM10.4853 3.20733C10.8758 2.81681 11.509 2.81681 11.8995 3.20733L12.6066 3.91444C12.9971 4.30496 12.9971 4.93813 12.6066 5.32865L9.93503 8.00023L12.799 10.8642C13.1895 11.2547 13.1895 11.8879 12.799 12.2784L12.0919 12.9855C11.7014 13.376 11.0682 13.376 10.6777 12.9855L7.81371 10.1215L4.82843 13.1068C4.4379 13.4974 3.80474 13.4974 3.41421 13.1068L2.70711 12.3997C2.31658 12.0092 2.31658 11.376 2.70711 10.9855L5.69239 8.00023L2.89949 5.20733C2.50897 4.81681 2.50897 4.18364 2.89949 3.79312L3.6066 3.08601C3.99713 2.69549 4.63029 2.69549 5.02082 3.08601L7.81371 5.87891L10.4853 3.20733Z',
						fill: '#FF0000',
					},
				},
			},
		},
		'&& .partially-checked': {
			'& span': {
				'& svg': {
					'& path': {
						d:
							'M4 0C1.79086 0 0 1.79086 0 4V12C0 14.2091 1.79086 16 4 16H12C14.2091 16 16 14.2091 16 12V4C16 1.79086 14.2091 0 12 0H4ZM3 8.5C3 9.05228 3.44772 9.5 4 9.5H12C12.5523 9.5 13 9.05229 13 8.5V7.5C13 6.94772 12.5523 6.5 12 6.5H4C3.44772 6.5 3 6.94772 3 7.5V8.5Z',
						fill: '#39A3FA',
					},
				},
			},
		},
	},
}));

export const RoleListing: React.FC<any> = (props) => {
	const {
		permissions,
		rolesList,
		findPermission,
		changePermission,
		handleModulePermissionChange,
		activeRoleId,
		checkModuleSelection,
	} = props;
	const { t } = useTranslation();
	const [open, setOpen] = React.useState({ permissionOpen: false, id: 0 });

	const handleTableRowClick = (e: any, id: any) => {
		e.preventDefault();
		e.stopPropagation();
		setOpen({ permissionOpen: id === open.id ? !open.permissionOpen : true, id: id });
	};

	const findModuleClass = (roles: any, moduleId: any) => {
		const modulePermission =
			roles && roles.permissions && roles.permissions.filter((item: any) => item.moduleId === moduleId);
		const permissionCount = modulePermission && modulePermission.length;

		if (permissionCount > 0) {
			const checked = modulePermission && modulePermission.filter((item: any) => item.isActive);
			return checked.length === permissionCount
				? 'custom-checked'
				: checked.length > 0
				? 'not-checked'
				: 'partially-checked';
		}

		return `not-checked`;
	};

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
										<Tooltip
											open={activeRoleId > 0 && props.clonedRoleId > 0}
											title={
												<Box className='tooltip-text'>
													<EmojiDoneIcon />
													<Typography>
														{t('goodJob')}
														<br />
														{t('managePermissionMessage')}
													</Typography>
												</Box>
											}
											placement='top'
											arrow
											classes={{ popper: 'tooltip-layout-with-icon' }}
										>
											<Typography variant='overline'> </Typography>
										</Tooltip>
									</Box>
								</TableCell>
								{rolesList.map((row: any, index: any) => (
									<TableCell
										align='center'
										key={`roleCell${row.roleId}`}
										className={`${row.roleId === activeRoleId ? 'activerole' : ''}`}
									>
										<Box className='cell-wrap' id={`role-card-${row.roleId}`}>
											<RoleCard
												{...props}
												roleDetail={row}
												isDefault={row.isDefault}
												updateRoleName={props.updateRoleName}
												rolesList={rolesList}
												setRolesList={props.setRolesList}
												activeRoleId={activeRoleId}
											/>
										</Box>
									</TableCell>
								))}
							</TableRow>
						</TableHead>
						<TableBody>
							{permissions.map((permission: any, permissionIndex: any) => (
								<Fragment key={`permission${permission.moduleId}`}>
									<TableRow
										hover
										onClick={(e) => handleTableRowClick(e, permission.moduleId)}
										className={`${open.permissionOpen && open.id === permission.moduleId ? 'expandRow' : ''}`}
									>
										<TableCell>
											<Box className='cell-wrap'>
												<Typography variant='body1'>{permission.moduleName}</Typography>
												<Typography variant='subtitle2'>{permission.description}</Typography>
												<Box className={'rotate-arrow'}>
													<RightArrowIcon />
												</Box>
											</Box>
										</TableCell>
										{rolesList.map((roles: any, roleIndex: any) => (
											<TableCell
												key={`module-${permission.moduleId}-${roles.roleId}`}
												className={`${roles.roleId === activeRoleId ? 'activerole' : ''}`}
											>
												<Box
													className='cell-wrap'
													onClick={(e) => {
														e.preventDefault();
														e.stopPropagation();
													}}
												>
													<Checkbox
														checkedIcon={<CheckedIcon />}
														icon={<PartialCheckedIcon />}
														indeterminateIcon={<UnCheckedIcon />}
														aria-label='Permission Checkbox'
														key={permission.moduleId}
														className={findModuleClass(roles, permission.moduleId)}
														// name={`module-${permission.moduleId}-${roles.roleId}`}
														indeterminate={checkModuleSelection(roles, permission.moduleId, permission) === null}
														checked={checkModuleSelection(roles, permission.moduleId, permission)}
														onChange={(e) => handleModulePermissionChange(e, roles.roleId, permission)}
													/>
												</Box>
											</TableCell>
										))}
									</TableRow>
									<TableRow>
										<TableCell colSpan={rolesList.length + 1}>
											<Collapse
												in={open.permissionOpen && open.id === permission.moduleId}
												timeout='auto'
												unmountOnExit
											>
												{permission.permissions.length &&
													permission.permissions.map((subPermission: any, subPermissionIndex: any) => (
														<TableRow key={`subPermission${subPermission.permissionId}`}>
															<TableCell>
																<Box className='cell-wrap'>
																	<Typography variant='body1'>{subPermission.permissionName}</Typography>
																</Box>
															</TableCell>

															{rolesList.map((role: any, index: any) => (
																<TableCell align='center' key={index}>
																	<Box className='cell-wrap'>
																		<Checkbox
																			checkedIcon={<CheckedIcon />}
																			icon={<PartialCheckedIcon />}
																			checked={findPermission(role, subPermission.permissionId)}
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
																			className={
																				findPermission(role, subPermission.permissionId)
																					? 'custom-checked'
																					: 'not-checked'
																			}
																			disabled={!subPermission.isEditable}
																		/>
																	</Box>
																</TableCell>
															))}
														</TableRow>
													))}
											</Collapse>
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
