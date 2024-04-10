import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Tab, Tabs } from '@material-ui/core';
import { AlignSettingIcon } from '../../../../config/svg/CommonSvg';
import { CreateOKRIcon, GoalsIcon } from '../../../../config/svg/MyGoalSvg';
import { getPerformanceGoalTabCount } from '../../../../action/adminSettings';
import { Enums } from '../../../../config/enums';
import { useDispatch } from 'react-redux';

export const AlignGoalsSettingsTab: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { a11yProps, tabSelected, handleTabChange } = props;

	const [tabsCount, setTabsCount] = useState<any>(null);

	useEffect(() => {
		getPerformanceGoalTabsCount();
	}, []);

	const getPerformanceGoalTabsCount = async () => {
		try {
			const response: any = await dispatch(getPerformanceGoalTabCount());
			if (response && response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
				const { entity } = response?.data;
				setTabsCount(entity || null);
			} else {
				setTabsCount(null);
			}
		} catch (error) {
			console.error(error);
		}
	};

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
					label={`${t('goalCycleLabel')} (${tabsCount?.goalCycleCount || 0})`}
					onClick={(e) => handleTabClick(e, 0)}
					value={0}
					{...a11yProps(0)}
				/>
				<Tab
					icon={<GoalsIcon />}
					label={`${t('goalFormLabel')} (${tabsCount?.goalFormCount || 0})`}
					onClick={(e) => handleTabClick(e, 1)}
					value={1}
					{...a11yProps(1)}
				/>
			</Tabs>
		</>
	);
};
