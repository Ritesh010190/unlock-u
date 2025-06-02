import React, { useState } from 'react';
import {
	Box,
	ClickAwayListener,
	FormControlLabel,
	FormLabel,
	List,
	ListItem,
	ListItemText,
	Switch,
	Tab,
	Tabs,
	TextField,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddIconSvg, BottomArrowIcon, DeleteIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';

export const CreateSkill: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const [openLevels, setOpenLevels] = useState<Boolean>(false);
	const [openRoles, setOpenRoles] = useState<Boolean>(false);

	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	function a11yProps(index: number) {
		return {
			id: `skill-tab-${index}`,
			'aria-controls': `skill-tabpanel-${index}`,
		};
	}
	const handleClickLevel = () => {
		setOpenLevels((prev: Boolean) => !prev);
	};
	const handleClickRole = () => {
		setOpenRoles((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpenLevels(false);
		setOpenRoles(false);
	};

	return (
		<>
			<Tabs
				className='okr-tabs drawer-tabs'
				value={tabSelected}
				onChange={handleTabChange}
				aria-label='Admin Skill Tabs'
			>
				<Tab label={t('Skill Details')} value={0} {...a11yProps(0)} />
				<Tab label={t('Add Bulk Skills')} value={1} {...a11yProps(1)} />
			</Tabs>
			<Box className='drawer-tabs-panel skill-framework-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='skill-framework-form'>
						{tabSelected === 0 && (
							<Box className='skill-framework-form-fields'>
								{/* Skill Framework Name */}
								<Box className='drawer-input-field'>
									<Box className='skill-framework-name-field'>
										<TextField
											fullWidth
											id='skillName'
											className='field-col2 helperText-bottom'
											label={t('Skill Name')}
											placeholder={t('Enter skill name')}
											name='skillName'
											InputLabelProps={{ shrink: true }}
											InputProps={{ 'aria-label': t('skillName'), disableUnderline: true }}
										/>
										<Box className='skill-status field-col2'>
											<FormControlLabel
												control={
													<Switch
														name='isAllEmployees'
														checked={true}
														//onChange={handleAllEmployeeSelection}
													/>
												}
												label={t('Active Skill')}
												labelPlacement='end'
												className='toggle-label'
											/>
										</Box>
									</Box>
								</Box>
								{/* Skill Framework Description */}
								<Box className='drawer-input-field'>
									<Box className='skill-framework-desc-field'>
										<TextField
											fullWidth
											id='skillDescription'
											className='helperText-bottom'
											label={t('Skill Description')}
											name='skillDescription'
											placeholder={t('Type skill description here')}
											multiline
											minRows={2}
											InputLabelProps={{ shrink: true }}
											InputProps={{ 'aria-label': t('skillDescription'), disableUnderline: true }}
										/>
									</Box>
								</Box>
								{/* Map Skill Framework Description */}
								<Box className='drawer-input-field'>
									<Box className='map-skill-last-level-field'>
										<FormLabel>
											{t('Map skill to last level')}
											<span className='asterisk'>*</span>
										</FormLabel>
										<Box className={`okr-team-dropdown scale-type-dropdown  ${openLevels ? 'active' : ''} `}>
											<OKRButton
												className={'dropdown-button'}
												//disabled={customScaleType === 'View' || customScaleType === 'Edit' ? true : false}
												icon={<BottomArrowIcon />}
												handleClick={handleClickLevel}
												text={t('Select Last Level')}
											/>
											{openLevels && (
												<ClickAwayListener onClickAway={handleClickAway}>
													<Box className='team-dropdown'>
														<Box className='team-dropdown-inner'>
															<Box className='dropdown-multi-list-sub-panel'>
																<List component='div' disablePadding>
																	<ListItem
																		component='div'
																		className='active'
																		// onClick={() => {
																		// 	handleScaleTypeChange(scaleType?.questionTypeId, scaleType?.name, scaleType);
																		// 	handleClickAway();
																		// }}
																	>
																		<ListItemText>Last Level Attribute 1</ListItemText>
																	</ListItem>
																	<ListItem component='div'>
																		<ListItemText>Last Level Attribute 2</ListItemText>
																	</ListItem>
																</List>
															</Box>
														</Box>
													</Box>
												</ClickAwayListener>
											)}
										</Box>
									</Box>
								</Box>
								<Box className='drawer-input-field'>
									<Box className='skill-in-demand-field'>
										<FormControlLabel
											control={
												<Switch
													name='isAllEmployees'
													checked={true}
													//onChange={handleAllEmployeeSelection}
												/>
											}
											label={t('In demand')}
											labelPlacement='end'
											className='toggle-label'
										/>
										<Typography variant='h6'>
											Select if the skill is a current priority. Helps filter key skills for workforce planning,
											training focus, or role mapping.
										</Typography>
									</Box>
								</Box>
								<Box className='drawer-blue-bg-full map-proficiency-area'>
									<Box className='map-proficiency-field' onClick={(event: any) => handleTabChange(event, 1)}>
										<OKRButton className='add-btn2' id={'add-custom-scale-btn'} icon={<AddIconSvg />} color='primary' />
										<Typography variant='subtitle1'>
											<em>Map Proficiency with Skill</em>
										</Typography>
									</Box>
								</Box>
								<Box className='drawer-input-field'>
									<Box className='map-skill-last-level-field'>
										<FormLabel>
											{t('Map role to skill')}
											<span className='asterisk'>*</span>
										</FormLabel>
										<Box className={`okr-team-dropdown scale-type-dropdown  ${openRoles ? 'active' : ''} `}>
											<OKRButton
												className={'dropdown-button'}
												//disabled={customScaleType === 'View' || customScaleType === 'Edit' ? true : false}
												icon={<BottomArrowIcon />}
												handleClick={handleClickRole}
												text={t('Select role')}
											/>
											{openRoles && (
												<ClickAwayListener onClickAway={handleClickAway}>
													<Box className='team-dropdown'>
														<Box className='team-dropdown-inner'>
															<Box className='dropdown-multi-list-sub-panel'>
																<List component='div' disablePadding>
																	<ListItem
																		component='div'
																		className='active'
																		// onClick={() => {
																		// 	handleScaleTypeChange(scaleType?.questionTypeId, scaleType?.name, scaleType);
																		// 	handleClickAway();
																		// }}
																	>
																		<ListItemText>Role 1</ListItemText>
																	</ListItem>
																	<ListItem component='div'>
																		<ListItemText>Role 2</ListItemText>
																	</ListItem>
																</List>
															</Box>
														</Box>
													</Box>
												</ClickAwayListener>
											)}
										</Box>
									</Box>
								</Box>
							</Box>
						)}
						{tabSelected === 1 && (
							<Box className='skill-framework-form-fields'>
								<Box className='drawer-input-field'>
									<Typography>To be develop</Typography>
								</Box>
							</Box>
						)}
					</Box>
				</form>
			</Box>
		</>
	);
};
