import React, { useState, useEffect, useRef } from 'react';
import { UserAssessmentHeader } from '../UserAssessmentHeader';
import { useTranslation } from 'react-i18next';
import { Enums } from '../../../config/enums';
import { TeamAssessmentHeader } from '../TeamAssessmentHeader';
import { Box, Typography, Button, Avatar } from '@material-ui/core';
import { BackArrow } from '../../../config/svg/GlobalSvg';

export const TeamAssessmentDetail = (props: any) => {
	const { performanceCycle, handleOneOnOneClick } = props;
	const { t } = useTranslation();

	return (
		<>
			<Box className='page-sub-head no-pad-bottom'>
				<Box className='back-to-main'>
					<Typography variant='body2'>
						<Button id='back-btn'>
							<BackArrow /> {t('back')}
						</Button>
					</Typography>
				</Box>
				<Box className='user-info'>
					<Box className='user-img'>
						<Avatar className='avatar-default' key={`user-icon-`} src={''}>
							DF
						</Avatar>
					</Box>

					<Box className='user-info-details'>
						<Typography>User Name</Typography>
					</Box>
				</Box>
			</Box>
			<TeamAssessmentHeader
				handleOneOnOneClick={handleOneOnOneClick}
				performanceCycle={performanceCycle}
				fromTeamAssessment={false}
				employeeId={Enums.ZERO}
			/>
		</>
	);
};
