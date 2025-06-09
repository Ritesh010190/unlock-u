import React, { useEffect, useState } from 'react';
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
import { SkillProficiencyDrawer } from './SkillProficiencyDrawer';

export const CreateSkill: React.FC<any> = (props: any) => {
	const { skillDrawerData } = props;
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const [openLevels, setOpenLevels] = useState<Boolean>(false);
	const [openRoles, setOpenRoles] = useState<any>({ open: false, data: {} });
	const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
	const [selectedLevelId, setSelectedLevelId] = useState<number | null>(null);
	const [proficiencyDescriptions, setProficiencyDescriptions] = useState(
		skillDrawerData?.skillFrsmworkProficiencyResponses?.map((item: any) => item.proficiencyScaleDescription) || []
	);
	useEffect(() => {
		setProficiencyDescriptions(
			skillDrawerData?.skillFrsmworkProficiencyResponses?.map((item: any) => item.proficiencyScaleDescription) || []
		);
	}, [skillDrawerData?.skillFrsmworkProficiencyResponses]);
	const handleProficiencyDescriptionChange = (idx: number, value: string) => {
		const updated = [...proficiencyDescriptions];
		updated[idx] = value;
		setProficiencyDescriptions(updated);
	};
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	const handleRoleSelect = (roleId: number) => {
		setSelectedRoleId(roleId);
		setOpenRoles(false);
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
	const handleLevelSelect = (levelId: number) => {
		setSelectedLevelId(levelId);
		setOpenLevels(false);
	};
	const handleClickAway = () => {
		setOpenLevels(false);
		setOpenRoles(false);
	};
	const handleMapRoles = (item: any) => {
		setOpenRoles({ open: true, data: item });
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
											{t('Map skill to ')}
											{skillDrawerData?.levelName ? skillDrawerData?.levelName : t('last level')}
										</FormLabel>{' '}
										<Box className={`okr-team-dropdown scale-type-dropdown ${openLevels ? 'active' : ''}`}>
											<OKRButton
												className={'dropdown-button'}
												icon={<BottomArrowIcon />}
												handleClick={handleClickLevel}
												text={
													selectedLevelId
														? skillDrawerData?.skillFrameworkLastLevelAttributeResponses?.find(
																(level: any) => level.levelAttributeDataId === selectedLevelId
														  )?.levelName || t('Select level')
														: t('Select level')
												}
											/>
											{openLevels && (
												<ClickAwayListener onClickAway={() => setOpenLevels(false)}>
													<Box className='team-dropdown'>
														<Box className='team-dropdown-inner'>
															<Box className='dropdown-multi-list-sub-panel'>
																<List component='div' disablePadding>
																	{skillDrawerData?.skillFrameworkLastLevelAttributeResponses?.map((level: any) => (
																		<ListItem
																			button
																			key={level.levelAttributeDataId}
																			selected={selectedLevelId === level.levelAttributeDataId}
																			onClick={() => handleLevelSelect(level.levelAttributeDataId)}
																		>
																			<ListItemText>{level.levelName}</ListItemText>
																		</ListItem>
																	))}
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
									<Box className='map-proficiency-header'>
										<Typography>{t('Map role and courses with each proficiency')}</Typography>
										<Typography variant='h6'>
											{t('Select roles and courses for each proficiency to enhance skill development.')}
										</Typography>
									</Box>
									<Box className='okr-list-panel-head'>
										<List disablePadding component='ul'>
											<ListItem className='map-proficiency-col1'>
												<Typography variant='body2' className='sort-title'>
													<span className='sortable-label'>
														<span className='txt-wrap'>{t('Proficiency')}</span>
													</span>
												</Typography>
											</ListItem>
											<ListItem className='map-proficiency-col2'>
												<Typography variant='body2' className='sort-title'>
													<span className='sortable-label'>
														<span className='txt-wrap'>{t('Roles')}</span>
													</span>
												</Typography>
											</ListItem>
											{/* <ListItem className='map-proficiency-col3'>
												<Typography variant='body2' className='sort-title'>
													<span className='sortable-label'>
														<span className='txt-wrap'>{t('Courses')}</span>
													</span>
												</Typography>
											</ListItem> */}
										</List>
									</Box>
									{skillDrawerData?.skillFrsmworkProficiencyResponses?.map((item: any, idx: number) => (
										<Box className='map-proficiency-content' key={item.proficiencyScaleId || idx}>
											<List disablePadding component='ul'>
												<ListItem className='map-proficiency-col1'>
													<TextField
														fullWidth
														id='proficiencyName'
														className='field-col1 helperText-bottom'
														label={item.proficiencyScaleName}
														placeholder={t('Proficiency scale description')}
														name='proficiencyName'
														InputLabelProps={{ shrink: true }}
														InputProps={{ 'aria-label': t('proficiencyName'), disableUnderline: true }}
													/>
												</ListItem>
												<ListItem className='map-proficiency-col2'>
													<OKRButton
														className='add-btn2'
														id={`add-custom-scale-btn-${idx}`}
														icon={<AddIconSvg />}
														color='primary'
														handleClick={() => handleMapRoles(item)} // implement if needed
													/>
													<Typography variant='subtitle1'>
														<em>{t('mapRoles')}</em>
													</Typography>
												</ListItem>
												{/* <ListItem className='map-proficiency-col3'>
													<OKRButton
														className='add-btn2'
														id={`add-custom-scale-btn-${idx}`}
														icon={<AddIconSvg />}
														color='primary'
														handleClick={() => handleMapRoles(item)} // implement if needed
													/>
													<Typography variant='subtitle1'>
														<em>{t('mapCourses')}</em>
													</Typography>
												</ListItem> */}
											</List>
										</Box>
									))}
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
			{openRoles.open && (
				<SkillProficiencyDrawer rolesData={skillDrawerData?.performanceRoleResponses} setOpenRoles={setOpenRoles} />
			)}
		</>
	);
};
