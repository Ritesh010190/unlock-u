import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, Chip, Link, Typography } from '@material-ui/core';
import '../../../../styles/pages/performance-development/pipList.scss';

export const PipMyList = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='pip-list-area'>
			<Box className='pip-card-panel'>
				<Box className='pip-card-header'>
					<Box className='user-info'>
						<Box className='user-img'>
							<Avatar className='avatar-default' />
						</Box>
						<Box className='user-info-details'>
							<Typography variant='h4' className='font-weight-normal'>
								Natalie Smith
							</Typography>
						</Box>
					</Box>
					<Box className='pip-status'>
						<Chip className='draft-chip' label={t('draft')} />
						<Chip className='active-chip' label={t('activeLabel')} />
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
