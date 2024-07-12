import React, { useEffect, useState } from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CreateGoalReview } from './CreateGoalReview';
import '../../../../styles/pages/admin/settings/goal-review-settings/goal-review-settings.scss';
import LinearLoader from '../../../Common/Loader';
import { GoalReviewsSettingsTab } from './GoalReviewsSettingsTab';
import { SettingsTabPanel } from '..';
import { GoalReviewList } from './GoalReviewLists';
import { useSelector } from 'react-redux';
import { Enums } from '../../../../config/enums';

export const GoalReviewSettings: React.FC<any> = (props: any) => {
	const { setTabSelected, tabSelected, handleTabChange, a11yProps, goalReviewOpen, setGoalReviewOpen } = props;
	const { t } = useTranslation();
	const [loader, setLoader] = useState<any>(false);
	const [pageIndex, setPageIndex] = useState<any>(1);
	const [pageSize, setPageSize] = useState<any>(Enums.TEN);
	const [goalCycleSearchValue, setGoalCycleSearchValue] = useState<string>('');
	const [goalCycleSearchTextArray, setGoalCycleSearchTextArray] = useState<string>('');
	const { paginationData } = useSelector((state: any) => state?.adminSettingReducer);

	return (
		<>
			{loader && (
				<Box className='loader-wrap-type1'>
					<LinearLoader />
				</Box>
			)}

			{goalReviewOpen && goalReviewOpen.open ? (
				<CreateGoalReview setTabSelected={setTabSelected} setGoalReviewOpen={setGoalReviewOpen} />
			) : (
				<Box className='goal-review-settings-area'>
					<Box className='admin-tabpanel-inner'>
						<Box className='admin-tabpanel-head'>
							<Box className='admin-tabpanel-head-left'>
								<GoalReviewsSettingsTab
									a11yProps={a11yProps}
									tabSelected={tabSelected}
									handleTabChange={(event: any, newValue: Number) => {
										handleTabChange(event, newValue);
									}}
								/>
							</Box>
						</Box>
						<SettingsTabPanel value={tabSelected} index={0}>
							<GoalReviewList
								goalCycleSearchTextArray={goalCycleSearchTextArray}
								pageIndex={pageIndex}
								pageSize={pageSize}
								setLoader={setLoader}
							/>
						</SettingsTabPanel>
					</Box>
				</Box>
			)}
		</>
	);
};
