import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Chip, List, ListItem, Typography } from '@material-ui/core';
import '../../../../styles/pages/performance-development/pip-view-mode.scss';

import { CalendarIcon, DownloadIcon } from '../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';

export const AttachmentList = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='pip-attachments-box full-rectangular-card'>
			<Typography variant='h6'>Attachments (2)</Typography>
			<Box className='pip-attachments-list'>
				<List>
					<ListItem>
						<span className='count'>1</span>
						<Box className='file-name'>
							<Typography>Infopro_learning_sales.pptx</Typography>
							<Box className='attachment-action'>
								<OKRButton className='download-btn' title={t('Download')} icon={<DownloadIcon />} />
							</Box>
						</Box>
					</ListItem>
					<ListItem>
						<span className='count'>2</span>
						<Box className='file-name'>
							<Typography>J&J_Case_Study_allocated_...eml</Typography>
							<Box className='attachment-action'>
								<OKRButton className='download-btn' title={t('Download')} icon={<DownloadIcon />} />
							</Box>
						</Box>
					</ListItem>
				</List>
			</Box>
		</Box>
	);
};
