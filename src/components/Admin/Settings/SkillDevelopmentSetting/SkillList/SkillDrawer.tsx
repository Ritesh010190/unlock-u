import React, { Fragment, useState } from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../../CommonComponent/MainDrawer';
//import { CreateSkillFramework } from './CreateSkillFramework';

export const SkillDrawer: React.FC<any> = (props: any) => {
	const {
		skillDrawerOpen,
		setSkillDrawerOpen,
		framework,
		handleOnChange,
		handleLevelChange,
		handleAddLevel,
		handleRemoveLevel,
		handleProficiencyChange,
		handleAddProficiency,
		handleRemoveProficiency,
		handleSaveFramework,
	} = props;
	const { t } = useTranslation();
	const handleDrawerClose = (event: any, type: string) => {
		if (type === 'save') {
			setSkillDrawerOpen(false);
		} else {
			setSkillDrawerOpen(false);
		}
	};
	return (
		<MainDrawer
			open={skillDrawerOpen}
			drawerClassName={`main-drawer-panel main-drawer-titlepanel`}
			transitionDuration={{ enter: 500, exit: 1000 }}
			headerTitle={t('Add Skill')}
			//loader={loader}
			children={<Box className='drawer-inner-content'>Test</Box>}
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
