import React, { Fragment, useState, useEffect } from 'react';
import { Box, DialogContent, DialogTitle, List, ListItem, ListItemText, Typography } from '@material-ui/core';
import Dialog from '@material-ui/core/Dialog';
import { useTranslation } from 'react-i18next';
import { CrossIcon } from '../../config/svg/CommonSvgIcon';
import { OKRButton } from './OKRButton';
import '../../styles/pages/user-performance/AssessmentPopup.scss';

export const AssessmentPopup: React.FC<any> = (props: any) => {
	const { handleCloseDialog, assessmentPopup } = props;
	const { t } = useTranslation();

	return (
		<Dialog
			onClose={(e) => handleCloseDialog(e, false)}
			aria-labelledby='simple-dialog-title'
			open={assessmentPopup?.open}
			className='assessment-popup'
		>
			<Box className='dialog-title'>
				<Box className='title-left'>
					<Typography variant='h2'>Performance Assessment and Rating Matrix</Typography>
					<List>
						<ListItem>
							<ListItemText primary={t('Total Sections 3')} />
						</ListItem>
						<ListItem>
							<ListItemText primary={t('Total Question 30')} />
						</ListItem>
					</List>
				</Box>
				<OKRButton className='close-assessment-popup' icon={<CrossIcon />} handleClick={handleCloseDialog} />
			</Box>
			<DialogContent dividers>
				<Box className=''>ewewe</Box>{' '}
			</DialogContent>
		</Dialog>
	);
};
