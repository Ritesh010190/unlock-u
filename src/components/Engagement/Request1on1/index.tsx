import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';

export default function Request1on1(props: any) {
	const { t } = useTranslation();

	return (
		<Box className='eng-request-1on1-container'>
			<Box className={`pad-container no-records-area`}>
				<Box className='no-record-message'>
					<Box className='create-align-link-area'>
						<Typography variant='h2'>No 1-on-1 yet</Typography>
						<Typography>Be the first to send someone a 1-on-1 Request.</Typography>
						<Box className='create-align-card create-new-obj-card'>
							<Box className='card-left'>
								<RequestOneOnOneIcon2 />
								<Box>
									<Typography variant='h2'>{'1-on-1'}</Typography>
									<Typography>{'Lets arranged a 1-on-1 meeting  and assign actionable tasks.'}</Typography>
								</Box>
							</Box>
							<Box className='card-right'>
								<OKRButton
									title={t('createGoalLabel')}
									className='add-btn-white'
									id='create-new-obj'
									icon={<AddIconSvg />}
								/>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	);
}
