import React, { useEffect, useState } from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CreateGoalReview } from './CreateGoalReview';
import '../../../../styles/pages/admin/settings/goal-review-settings/goal-review-settings.scss';
import LinearLoader from '../../../Common/Loader';
import { GoalReviewsSettingsTab } from './GoalReviewsSettingsTab';

export const GoalReviewSettings: React.FC<any> = (props: any) => {
	const {
		setTabSelected,
		tabSelected,
		handleTabChange,
		a11yProps,
		goalReviewOpen,
		setGoalReviewOpen,
		handleGoalReviewOpen,
	} = props;
	const { t } = useTranslation();
	const [loader, setLoader] = useState<any>(false);

	return (
		<>
			{loader && (
				<Box className='loader-wrap-type1'>
					<LinearLoader />
				</Box>
			)}
			<Box className='goal-review-settings-area'>
				{goalReviewOpen && goalReviewOpen.open ? (
					<CreateGoalReview setTabSelected={setTabSelected} setGoalReviewOpen={setGoalReviewOpen} />
				) : (
					<Box className='align-settings'>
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
						</Box>
					</Box>
				)}
			</Box>
		</>
	);
};
