import React, { Fragment, useState } from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../../CommonComponent/MainDrawer';
import { CreateSkillFramework } from './CreateSkillFramework';

export const SkillFrameworkDrawer: React.FC<any> = (props: any) => {
	const {
		skillFrameworkOpen,
		setSkillFrameworkOpen,
		frameworkName,
		setFrameworkName,
		description,
		setDescription,
		levels,
		setLevels,
		frameworks,
		handleLevelNameChange,
		handleAddLevel,
		handleRemoveLevel,
		handleSaveFramework,
	} = props;
	const { t } = useTranslation();
	const handleDrawerClose = (event: any, type: string) => {
		if (type === 'save') {
			setSkillFrameworkOpen(false);
		} else {
			setSkillFrameworkOpen(false);
		}
	};
	return (
		<MainDrawer
			open={skillFrameworkOpen}
			drawerClassName={`main-drawer-panel main-drawer-titlepanel`}
			transitionDuration={{ enter: 500, exit: 1000 }}
			headerTitle={t('Skill Framework')}
			//loader={loader}
			children={
				<Box className='drawer-inner-content'>
					<CreateSkillFramework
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
				</Box>
			}
			saveButtonText={t('saveBtn')}
			//isSaveButtonDisabled={selectedIds.length === 0}
			isFooterVisible={true}
			rightCloseBtn={true}
			handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
			handleSaveClick={(event: any) => handleSaveFramework(event, 'save')}
			handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
		/>
	);
};
