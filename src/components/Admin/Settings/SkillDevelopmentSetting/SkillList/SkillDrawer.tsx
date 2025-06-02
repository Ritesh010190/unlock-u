import React, { Fragment, useState } from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../../CommonComponent/MainDrawer';
import { CreateSkill } from './CreateSkill';

export const SkillDrawer: React.FC<any> = (props: any) => {
	const { skillDrawerOpen, setSkillDrawerOpen } = props;
	const { t } = useTranslation();
	const handleDrawerClose = (event: any, type: string) => {
		if (type === 'save') {
			setSkillDrawerOpen(false);
		} else {
			setSkillDrawerOpen(false);
		}
	};

	return (
		<>
			<MainDrawer
				open={skillDrawerOpen}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('Add Skill')}
				children={
					<Box className='drawer-inner-content'>
						<CreateSkill {...props} />
					</Box>
				}
				saveButtonText={t('saveBtn')}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
			/>
		</>
	);
};
