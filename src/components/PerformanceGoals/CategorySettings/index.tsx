import React, { Fragment, useEffect, useState } from 'react';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { Box, Typography } from '@material-ui/core';
import { CategorySettingsDrawer } from './CategorySettingsDrawer';
import { getMonthDateYearTime } from '../../../config/utils';

export const CategorySettings: React.FC<any> = (props) => {
	const { t, categorySettingsOpen, handleSettingsDrawerClose, selectTab, loader, performanceGoalsList } = props;
	const [tabSelected, setTabSelected] = useState<Number>(0);

	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};

	useEffect(() => {
		if (selectTab === 'attachments') {
			setTabSelected(0);
		} else if (selectTab === 'conversation') {
			setTabSelected(1);
		}
	}, [selectTab]);
	console.log(performanceGoalsList);
	return (
		<Fragment>
			<OKRDrawer
				open={categorySettingsOpen.open}
				drawerClassName='main-drawer-panel main-drawer-no-footer category-settings-drawer'
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={
					<>
						{t('categoryLevel')}{' '}
						{performanceGoalsList?.settingDurationStartDate && performanceGoalsList?.settingDurationEndDate && (
							<span>
								{`(${getMonthDateYearTime(performanceGoalsList?.settingDurationStartDate)} to ${getMonthDateYearTime(
									performanceGoalsList?.settingDurationEndDate
								)})`}
							</span>
						)}
					</>
				}
				children={
					<Box className='drawer-inner-content'>
						<CategorySettingsDrawer
							{...props}
							kr={{
								...categorySettingsOpen.data,
								goalSourceId: categorySettingsOpen.data.performanceGoalLinkedFormCategoryId,
							}}
							t={t}
							handleTabChange={handleTabChange}
							tabSelected={tabSelected}
						/>
					</Box>
				}
				moreButton={<></>}
				handleDrawerClose={(event) => handleSettingsDrawerClose(event)}
				handleSaveClick={(event) => handleSettingsDrawerClose(event)}
				handleCancelClick={(event) => handleSettingsDrawerClose(event)}
				hideDefaultButton={false}
				loader={loader}
				isFooterVisible={false}
				isSaveButtonDisabled={false}
				isAnyDrawerOpened={props.isAnyDrawerOpened}
				appDrawerInfo={props.appDrawerInfo}
			/>
		</Fragment>
	);
};
