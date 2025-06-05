import React, { Fragment, useEffect, useState } from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../../CommonComponent/MainDrawer';
import { CreateSkill } from './CreateSkill';
import { skillDrawerDataApi } from '../../../../../action/adminSettings';
import { useDispatch } from 'react-redux';

export const SkillDrawer: React.FC<any> = (props: any) => {
	const { skillDrawerOpen, setSkillDrawerOpen } = props;
	const { t } = useTranslation();
		const [skillDrawerData, setSkillDrawerData] = useState<any>({});
	
	const handleDrawerClose = (event: any, type: string) => {
		if (type === 'save') {
			setSkillDrawerOpen(false);
		} else {
			setSkillDrawerOpen(false);
		}
	};
		const dispatch = useDispatch();
	
		useEffect(() => {
			getMaterSkillData();
		}, []);
		const getMaterSkillData = async () => {
			try {
				const response: any = await dispatch(skillDrawerDataApi());
				if (response) {
					if (response && response.data && response.data.status === 200) {
						
						setSkillDrawerData(response.data.entity || {});
					} else {
					}
				}
			} catch (e) {
				console.error(e);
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
						<CreateSkill {...props} skillDrawerData={skillDrawerData} />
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
