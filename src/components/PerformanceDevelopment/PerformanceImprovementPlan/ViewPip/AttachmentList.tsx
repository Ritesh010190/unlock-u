import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Chip, List, ListItem, Typography } from '@material-ui/core';
import '../../../../styles/pages/performance-development/pip-view-mode.scss';
import NofoundImg from '../../../../images/no-attachments.svg';
import { CalendarIcon, DownloadIcon } from '../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';

export const AttachmentList = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='pip-attachments-box full-rectangular-card'>
			<>
				<Typography variant='h6'>Attachments (2)</Typography>
				<Box className='pip-attachments-list'>
					<List>
						<ListItem>
							<span className='count'>1</span>
							<Box className='file-name'>
								<Typography>Infopro_learning_sales.pptx</Typography>
								<Box className='attachment-action'>
									<OKRButton className='btn' title={t('Download')} icon={<DownloadIcon />} />
								</Box>
							</Box>
						</ListItem>
						<ListItem>
							<span className='count'>2</span>
							<Box className='file-name'>
								<Typography>J&J_Case_Study_allocated_...eml</Typography>
								<Box className='attachment-action'>
									<OKRButton className='btn' title={t('Download')} icon={<DownloadIcon />} />
								</Box>
							</Box>
						</ListItem>
					</List>
				</Box>
			</>
			{/* No Record content */}
			<Box className='user-no-record'>
				<Typography variant='h4'>No Attachments uploaded.</Typography>
				<Typography className='font-weight-normal'>Edit plan to upload attachments</Typography>
				<AnimatedIcon
					className=''
					width='188'
					type='image/svg+xml'
					alt={t('globalSearchNoRecord')}
					imagePath={NofoundImg}
				/>
			</Box>
		</Box>
	);
};
