import React, { useState } from 'react';
import { Box, Tab, Tabs, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { FrameworkList } from './FrameworkList';
import { SettingsTabPanel } from '..';
import '../../../../styles/pages/admin/settings/skillFramework.scss';
import { SkillDevelopment } from '../../../../config/svg/CommonSvgIcon';
import { SkillFrameworkDrawer } from './FrameworkList/SkillFrameworkDrawer';

interface FrameworkLevel {
	name: string;
}

interface Framework {
	name: string;
	description: string;
	levels: FrameworkLevel[];
}

export const SkillDevelopmentSetting: React.FC<any> = (props: any) => {
	const { tabSelected, a11yProps, handleTabChange, skillFrameworkOpen, setSkillFrameworkOpen } = props;
	const { t } = useTranslation();
	const resetTabDetailsAndChange = (event: any, newValue: Number) => {
		handleTabChange(event, newValue);
	};

	const [frameworkName, setFrameworkName] = useState('');
	const [description, setDescription] = useState('');
	const [levels, setLevels] = useState<FrameworkLevel[]>([{ name: '' }]);
	const [frameworks, setFrameworks] = useState<Framework[]>([]);

	const handleLevelNameChange = (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
		const newLevels = [...levels];
		newLevels[index].name = e.target.value;
		setLevels(newLevels);
	};

	const handleAddLevel = () => {
		if (levels.length < 6) {
			setLevels([...levels, { name: '' }]);
		}
	};

	const handleRemoveLevel = (index: number) => {
		const newLevels = levels.filter((_, i) => i !== index);
		setLevels(newLevels);
	};

	const handleSaveFramework = (e: React.FormEvent) => {
		e.preventDefault();
		if (!frameworkName.trim() || !description.trim() || levels.some((l) => !l.name.trim())) {
			alert('Please fill all fields and levels.');
			return;
		}
		const newFramework: Framework = {
			name: frameworkName,
			description,
			levels: levels.map((l) => ({ name: l.name })),
		};
		setFrameworks([...frameworks, newFramework]);
		setFrameworkName('');
		setDescription('');
		setLevels([{ name: '' }]);
		setSkillFrameworkOpen(false);
	};

	return (
		<>
			{skillFrameworkOpen && skillFrameworkOpen.open && (
				<SkillFrameworkDrawer
					{...props}
					skillFrameworkOpen={skillFrameworkOpen}
					setSkillFrameworkOpen={setSkillFrameworkOpen}
					frameworkName={frameworkName}
					setFrameworkName={setFrameworkName}
					description={description}
					setDescription={setDescription}
					levels={levels}
					setLevels={setLevels}
					frameworks={frameworks}
					handleLevelNameChange={handleLevelNameChange}
					handleAddLevel={handleAddLevel}
					handleRemoveLevel={handleRemoveLevel}
					handleSaveFramework={handleSaveFramework}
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
								<Tab icon={<SkillDevelopment />} label={t('Skills')} value={1} {...a11yProps(1)}></Tab>
							</Tabs>
						</Box>
						<Box className='admin-tabpanel-head-right'></Box>
					</Box>
					<SettingsTabPanel value={tabSelected} index={0}>
						<FrameworkList levels={levels} frameworks={frameworks} {...props} />
					</SettingsTabPanel>
					<SettingsTabPanel value={tabSelected} index={1}>
						<Typography>Skill</Typography>
					</SettingsTabPanel>
				</Box>
			</Box>
		</>
	);
};
