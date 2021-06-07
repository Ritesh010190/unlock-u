import React, { Fragment } from 'react';
import { Box, Typography } from '@material-ui/core';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { AlignmentImage } from '../../../config/svg/AlignmentSvg';
import TeamMap from '../TeamMap';

export const TeamTabs: React.FC<any> = (props) => {
	const { tabValue, userDetail, teamStatus, teamResult, tabFilter, t } = props;
	return (
		<Fragment>
			{teamStatus === 'success' && teamResult && teamResult.length > 0 ? (
				<TeamMap
					{...props}
					userDetail={userDetail}
					tabValue={tabValue}
					tabFilter={tabFilter}
					handleDeleteOkr={props.handleDeleteOkr}
					setOpenDrawer={props.setOpenDrawer}
					setModalProps={props.setModalProps}
					updateProgress={props.updateProgress}
					showEditLoader={props.showEditLoader}
					currentUser={props.currentUser}
				/>
			) : teamStatus === 'pending' ? (
				<Box className='welcome-content'>
					<Box textAlign='center'>
						<Typography>Loading...</Typography>
					</Box>
				</Box>
			) : teamStatus === 'success' ? (
				<Fragment>
					<Box className='welcome-content'>
						<Box textAlign='center'>
							<AnimatedIcon
								className=''
								width='519'
								type='image/svg+xml'
								alt='WelcomeImage'
								imagePath={AlignmentImage}
							/>
							<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
							<Typography>{t('myGoalNoDataMsg2')}</Typography>
						</Box>
					</Box>
				</Fragment>
			) : (
				<></>
			)}
		</Fragment>
	);
};
