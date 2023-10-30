import { Box, Typography } from '@material-ui/core';
import React, { useState } from 'react';
// import { useTranslation } from 'react-i18next';
import { ViewFeedback } from '../../../config/svg/PersonalFeedbackSvg';
import { UserAvatarGroup } from '../../Admin/CommonComponent/UserAvatarGroup';

export const FeedbackTile = (props: any) => {
	const {
		tileIcon,
		tileScore,
		tileTitle,
		tileSubHead,
		tileScoreLeft,
		directReporteeList = null,
		tileSecondIcon,
	} = props;
	// const { t } = useTranslation();
	// console.log('directReporteeList ===>', directReporteeList);

	return (
		<Box className='feedback-states-area '>
			<Box className={`feedback-state-box`}>
				<Box className='title-box'>
					<Typography variant='h2' className='feedback-state-title'>
						{tileIcon || <ViewFeedback />}
						{tileScore}
					</Typography>
					{tileScoreLeft ? (
						<Typography variant='h2' className='feedback-state-title'>
							{tileSecondIcon || <ViewFeedback />}
							{tileScoreLeft}
						</Typography>
					) : (
						<></>
					)}
				</Box>

				{tileTitle ? <Typography variant='h5'>{tileTitle || ''}</Typography> : <></>}
				{tileSubHead ? (
					<Typography variant='h6' className='font-weight-normal'>
						{tileSubHead || ''}
					</Typography>
				) : (
					<></>
				)}
				{directReporteeList && directReporteeList?.length ? (
					<>
						<UserAvatarGroup
							{...props}
							assignedUserDetails={directReporteeList}
							isUserPlaceholder={true}
							subTitle={' '}
							helpText={' '}
							max={6}
							handleAddUserClick={() => {}}
							isOnHoverVisible={true}
							isUserAvatarClick={false}
							handleUserAvatarClick={() => {}}
							isDisabled={true}
							isAddUserButtonHide={true}
						/>
					</>
				) : (
					<></>
				)}
			</Box>
		</Box>
	);
};
