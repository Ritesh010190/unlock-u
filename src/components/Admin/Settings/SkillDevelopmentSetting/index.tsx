import React, { useEffect, useState } from 'react';
import { Box, Tab, Tabs, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { FrameworkList } from './FrameworkList';
import { SettingsTabPanel } from '..';
import '../../../../styles/pages/admin/settings/skillFramework.scss';
import { SkillDevelopment } from '../../../../config/svg/CommonSvgIcon';
import { SkillFrameworkDrawer } from './FrameworkList/SkillFrameworkDrawer';
import { useDispatch } from 'react-redux';
import { Enums } from '../../../../config/enums';
import { createSkillFramework } from '../../../../action/adminSettings';
import { SkillDrawer } from './SkillList/SkillDrawer';

export const SkillDevelopmentSetting: React.FC<any> = (props: any) => {
	const { tabSelected, a11yProps, handleTabChange, skillFrameworkOpen, setSkillFrameworkOpen, setSkillDrawerOpen } =
		props;
	const { t } = useTranslation();
	const dispatch = useDispatch();

	// State to manage form data
	const [framework, setFramework] = useState({
		frameworkName: '',
		description: '',
		levels: [
			{ name: '', description: '', isActive: true }, // Level 1 (enabled)
			{ name: '', description: '', isActive: false }, // Level 2 (disabled)
		],
		proficiencyScales: [{ proficiencyScaleName: '', proficiencyScaleDescription: '' }],
	});

	const resetTabDetailsAndChange = (event: any, newValue: Number) => {
		handleTabChange(event, newValue);
	};

	// Handle input changes for framework name and description
	const handleOnChange = (name: string, value: string) => {
		setFramework((prev) => ({ ...prev, [name]: value }));
	};

	const handleSaveFramework = async () => {
		// Validation
		if (!framework.frameworkName) {
			alert('Framework name is required.');
			return;
		}
		if (!framework.levels[0]?.name.trim() || !framework.levels[0]?.description.trim()) {
			alert('Level 1 must have both name and description filled.');
			return;
		}
		if (framework.proficiencyScales.some((p) => !p.proficiencyScaleName || !p.proficiencyScaleDescription)) {
			alert('All proficiency scales must have a name and description.');
			return;
		}

		// Transform state to API format, setting isLevelXActive based on filled fields
		const frameworkData = {
			skillFrameworkId: 0,
			frameworkName: framework.frameworkName,
			description: framework.description || '',
			isLevelOneActive: !!(framework.levels[0]?.name.trim() && framework.levels[0]?.description.trim()),
			levelOneName: framework.levels[0]?.name || '',
			levelOneDescription: framework.levels[0]?.description || '',
			isLevelTwoActive: !!(framework.levels[1]?.name.trim() && framework.levels[1]?.description.trim()),
			levelTwoName: framework.levels[1]?.name || '',
			levelTwoDescription: framework.levels[1]?.description || '',
			isLevelThreeActive: !!(framework.levels[2]?.name.trim() && framework.levels[2]?.description.trim()),
			levelThreeName: framework.levels[2]?.name || '',
			levelThreeDescription: framework.levels[2]?.description || '',
			isLevelFourActive: !!(framework.levels[3]?.name.trim() && framework.levels[3]?.description.trim()),
			levelFourName: framework.levels[3]?.name || '',
			levelFourDescription: framework.levels[3]?.description || '',
			isLevelFiveActive: !!(framework.levels[4]?.name.trim() && framework.levels[4]?.description.trim()),
			levelFiveName: framework.levels[4]?.name || '',
			levelFiveDescription: framework.levels[4]?.description || '',
			isLevelSixActive: !!(framework.levels[5]?.name.trim() && framework.levels[5]?.description.trim()),
			levelSixName: framework.levels[5]?.name || '',
			levelSixDescription: framework.levels[5]?.description || '',
			proficiencyScales: framework.proficiencyScales.map((p) => ({
				proficiencyScaleName: p.proficiencyScaleName || '',
				proficiencyScaleDescription: p.proficiencyScaleDescription || '',
			})),
		};

		try {
			console.log('API Payload:', JSON.stringify(frameworkData, null, 2));
			const response: any = await dispatch(createSkillFramework(frameworkData));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				alert('Skill Framework created successfully!');
				setSkillFrameworkOpen({ open: false });
				setFramework({
					frameworkName: '',
					description: '',
					levels: [
						{ name: '', description: '', isActive: true },
						{ name: '', description: '', isActive: false },
					],
					proficiencyScales: [{ proficiencyScaleName: '', proficiencyScaleDescription: '' }],
				});
			} else {
				console.error('API Error Response:', response?.data);
				alert(`Failed to create Skill Framework: ${response?.data?.message || 'Unknown error'}`);
			}
		} catch (error: any) {
			console.error('API Request Failed:', error.response?.data || error.message);
			alert(`An error occurred while saving the framework: ${error.response?.data?.message || error.message}`);
		}
	};
	// const handleLevelChange = (index: number, field: string, value: string) => {
	// 	setFramework((prev) => {
	// 		const updatedLevels = [...prev.levels];
	// 		updatedLevels[index] = { ...updatedLevels[index], [field]: value };

	// 		// Enable next row if current row is filled and next row exists
	// 		if (
	// 			index < updatedLevels.length - 1 &&
	// 			updatedLevels[index].name.trim() &&
	// 			updatedLevels[index].description.trim()
	// 		) {
	// 			updatedLevels[index + 1] = { ...updatedLevels[index + 1], isActive: true };
	// 		}

	// 		// Find the last enabled level and its index
	// 		let lastEnabledIndex = -1;
	// 		let lastEnabledLevel = null;
	// 		for (let i = updatedLevels.length - 1; i >= 0; i--) {
	// 			if (updatedLevels[i].isActive) {
	// 				lastEnabledLevel = updatedLevels[i];
	// 				lastEnabledIndex = i;
	// 				break;
	// 			}
	// 		}

	// 		// Auto-add a new disabled level if the last enabled level is filled and < 6 levels
	// 		if (
	// 			updatedLevels.length < 6 &&
	// 			lastEnabledLevel &&
	// 			lastEnabledLevel.name.trim() &&
	// 			lastEnabledLevel.description.trim() &&
	// 			index === lastEnabledIndex
	// 		) {
	// 			updatedLevels.push({ name: '', description: '', isActive: false });
	// 		}

	// 		return { ...prev, levels: updatedLevels };
	// 	});
	// };

	const handleLevelChange = (index: number, field: string, value: string) => {
		setFramework((prev) => {
			const updatedLevels = [...prev.levels];
			updatedLevels[index] = { ...updatedLevels[index], [field]: value };

			// Enable next level if current is filled
			if (
				index < 5 && // up to 6 levels (0-based)
				updatedLevels[index].name.trim() &&
				updatedLevels[index].description.trim()
			) {
				// Ensure next level exists
				if (!updatedLevels[index + 1]) {
					updatedLevels.push({ name: '', description: '', isActive: false });
				}
				updatedLevels[index + 1].isActive = true;
			}

			// Always keep at least 2 levels
			while (updatedLevels.length < 2) {
				updatedLevels.push({ name: '', description: '', isActive: false });
			}
			// Limit to 6 levels
			if (updatedLevels.length > 6) {
				updatedLevels.length = 6;
			}

			return { ...prev, levels: updatedLevels };
		});
	};

	// Handle input changes for proficiency scales
	const handleProficiencyChange = (index: number, field: string, value: string) => {
		setFramework((prev) => {
			const updatedProficiencies = [...prev.proficiencyScales];
			updatedProficiencies[index] = { ...updatedProficiencies[index], [field]: value };
			return { ...prev, proficiencyScales: updatedProficiencies };
		});
	};

	// Add a new level (up to 6)
	const handleAddLevel = () => {
		if (framework.levels.length < 6) {
			setFramework((prev) => ({
				...prev,
				levels: [...prev.levels, { name: '', description: '', isActive: true }],
			}));
		}
	};

	// Remove a level (cannot remove the first level)
	const handleRemoveLevel = (index: number) => {
		if (index === 0) return; // Prevent removing the first level
		setFramework((prev) => ({
			...prev,
			levels: prev.levels.filter((_, i) => i !== index),
		}));
	};

	// Add a new proficiency scale
	const handleAddProficiency = () => {
		setFramework((prev) => ({
			...prev,
			proficiencyScales: [...prev.proficiencyScales, { proficiencyScaleName: '', proficiencyScaleDescription: '' }],
		}));
	};

	// Remove a proficiency scale
	const handleRemoveProficiency = (index: number) => {
		setFramework((prev) => ({
			...prev,
			proficiencyScales: prev.proficiencyScales.filter((_, i) => i !== index),
		}));
	};

	return (
		<>
			{skillFrameworkOpen && skillFrameworkOpen.open && (
				<SkillFrameworkDrawer
					framework={framework}
					handleOnChange={handleOnChange}
					handleLevelChange={handleLevelChange}
					handleAddLevel={handleAddLevel}
					handleRemoveLevel={handleRemoveLevel}
					handleProficiencyChange={handleProficiencyChange}
					handleAddProficiency={handleAddProficiency}
					handleRemoveProficiency={handleRemoveProficiency}
					handleSaveFramework={handleSaveFramework}
					skillFrameworkOpen={skillFrameworkOpen}
					setSkillFrameworkOpen={setSkillFrameworkOpen}
					{...props}
				/>
			)}
			{setSkillDrawerOpen && setSkillDrawerOpen.open && (
				<SkillDrawer
					framework={framework}
					handleOnChange={handleOnChange}
					handleLevelChange={handleLevelChange}
					handleAddLevel={handleAddLevel}
					handleRemoveLevel={handleRemoveLevel}
					handleProficiencyChange={handleProficiencyChange}
					handleAddProficiency={handleAddProficiency}
					handleRemoveProficiency={handleRemoveProficiency}
					handleSaveFramework={handleSaveFramework}
					skillDrawerOpen={setSkillDrawerOpen}
					setSkillDrawerOpen={setSkillDrawerOpen}
					{...props}
				/>
			)}
			<Box className='skill-development-area'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='admin-tabpanel-head-left'>
							<Tabs
								className='okr-tab-button'
								value={tabSelected}
								onChange={resetTabDetailsAndChange}
								aria-label='Admin Tabs'
							>
								<Tab icon={<SkillDevelopment />} label={t('skillFramework')} value={0} {...a11yProps(0)}></Tab>
								<Tab icon={<SkillDevelopment />} label={t('skillLabel')} value={1} {...a11yProps(1)}></Tab>
							</Tabs>
						</Box>
						<Box className='admin-tabpanel-head-right'></Box>
					</Box>
					<SettingsTabPanel value={tabSelected} index={0}>
						<FrameworkList framework={framework} {...props} />
					</SettingsTabPanel>
					<SettingsTabPanel value={tabSelected} index={1}>
						<Typography>Skill</Typography>
					</SettingsTabPanel>
				</Box>
			</Box>
		</>
	);
};
