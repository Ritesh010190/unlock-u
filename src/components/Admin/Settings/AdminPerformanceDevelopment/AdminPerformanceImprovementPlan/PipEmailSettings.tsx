import React, { useEffect, useState } from 'react';
import { Box, TextField, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import CkEditor from '../../../../Common/CkEditor/CkEditor';

export const PipEmailSettings: React.FC<any> = (props: any) => {
	const { t } = props;

	return (
		<Box className='performance-development-card full-rectangular-card pip-email-settings'>
			<Box className='pd-card-header'>
				<Typography variant='h4' className='font-weight-normal'>
					{t('pipEmailSettingsLabel')}
				</Typography>
			</Box>
			<Box className='pip-email-content'>
				<Box className='pip-email-pad-bottom'>
					<Typography variant='h5'>From: Unlock</Typography>
					<Typography variant='h5'>To: 'Nominee name'</Typography>
					<Box className='pip-email-subject-field'>
						<Typography variant='h5'>Subject: </Typography>
						<TextField className='resolution-text-field' placeholder={t('pipEmailSubjectLabel')} />
					</Box>
				</Box>
				<Box className='pip-email-pad-bottom'>
					<Typography>Hi 'Nominee name',</Typography>
				</Box>
				<Box className='pip-email-pad-bottom'>
					<Typography>
						A Performance Improvement Plan has been created for you by initiator "Initiator name" which starts on "
						Start date" and ends on "End date".
					</Typography>
				</Box>
				<Box className='pip-email-pad-bottom'>
					<Typography>Details of the PIP are:</Typography>
				</Box>
				<Box className='pip-email-pad-bottom'>
					<Typography>Title: 'Title'</Typography>
					<Typography>Summary: 'Summary'</Typography>
					<Typography>
						To view other details like Areas of Improvement, Tasks (if added), Linked Feedbacks (if added), Documents
						(if added), Reviewer names, etc., you can login to the application
					</Typography>
					<OKRButton className='btn-primary view-plan-btn' text='View Plan' disabled />
				</Box>
				<Box className='pip-email-pad-bottom'>
					<Typography>The PIP process also includes reviews to be conducted. Here are the review dates:</Typography>
				</Box>
				<Box className='pip-email-pad-bottom'>
					<Typography>
						Please be available during these dates and share the progress you made with all the reviewers.
					</Typography>
					<Typography>To add these dates to your calendar, click on the attached ICS files.</Typography>

					<Typography>If dates are updated or added, you will receive separate mails accordingly.</Typography>
				</Box>
				<Box className='pip-email-pad-bottom'>
					<CkEditor />
				</Box>
				<Typography>Regards,</Typography>
				<Typography>Team Unlock:U</Typography>
			</Box>
		</Box>
	);
};
