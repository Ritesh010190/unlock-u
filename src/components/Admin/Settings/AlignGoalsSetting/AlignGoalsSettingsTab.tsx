import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Tab, Tabs } from '@material-ui/core';
import { AlignSettingIcon } from '../../../../config/svg/CommonSvg';
import { CreateOKRIcon } from '../../../../config/svg/MyGoalSvg';

export const AlignGoalsSettingsTab: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const { a11yProps, tabSelected, handleTabChange } = props;

	const handleTabClick = (event: any, newValue: Number) => {
		event.preventDefault();
		event.stopPropagation();
		handleTabChange(event, newValue);
	};

	return (
		<>
			<Tabs className='okr-tab-button align-setting-tab-button ' value={tabSelected} aria-label='Align Tabs'>
				<Tab
					icon={<AlignSettingIcon />}
					label={`${t('goalCycleLabel')}`}
					onClick={(e) => handleTabClick(e, 0)}
					value={0}
					{...a11yProps(0)}
				/>
				<Tab
					icon={<CreateOKRIcon />}
					label={`${t('goalFormLabel')}`}
					onClick={(e) => handleTabClick(e, 1)}
					value={1}
					{...a11yProps(1)}
				/>
			</Tabs>
		</>
	);
};
