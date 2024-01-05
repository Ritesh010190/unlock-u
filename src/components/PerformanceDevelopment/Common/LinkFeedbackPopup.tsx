import React, { useState, useEffect } from 'react';
import { Avatar, Box, DialogContent, DialogTitle, List, ListItem, ListItemText, Typography } from '@material-ui/core';
import Dialog from '@material-ui/core/Dialog';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { CrossIcon } from '../../../config/svg/CommonSvgIcon';
import { getUserName } from '../../../config/utils';

export const LinkFeedbackPopup: React.FC<any> = (props: any) => {
	const { handleCloseDialog, linkFeedbackPopup, pipDetails } = props;
	const { t } = useTranslation();

	return (
		<Dialog
			onClose={(e) => handleCloseDialog(e, false)}
			aria-labelledby='simple-dialog-title'
			open={linkFeedbackPopup?.open}
			className='assessment-popup'
		>
			<Box className='dialog-title'>
				<Box className='title-left'>
					<Typography variant='h2'>{t('Linked Feedback')}</Typography>
					<List>
						<ListItem>
							<Box className='user-info v-center'>
								<Box className='user-img'>
									{/* <Avatar className='avatar-default'>DF</Avatar> */}
									{pipDetails?.nomineeDetails ? (
										<>
											{pipDetails?.nomineeDetails?.imagePath ? (
												<Avatar className='avatar-default' src={pipDetails?.nomineeDetails.imagePath} />
											) : (
												<Avatar className={'avatar-default'}>
													{getUserName({
														firstName: pipDetails?.nomineeDetails?.firstName || '',
														lastName: pipDetails?.nomineeDetails?.lastName || '',
														fullName: pipDetails?.nomineeDetails?.fullName || '',
													})}
												</Avatar>
											)}
										</>
									) : (
										<></>
									)}
								</Box>
								<Box className='user-info-details'>
									{/* <Typography variant='h4'>{'User Name'}</Typography> */}
									<Typography variant='h4'>{`${pipDetails?.nomineeDetails?.firstName || ''} ${
										pipDetails?.nomineeDetails?.lastName || ''
									}`}</Typography>
								</Box>
							</Box>
						</ListItem>
					</List>
				</Box>
				<OKRButton className='close-assessment-popup' icon={<CrossIcon />} handleClick={handleCloseDialog} />
			</Box>
			<DialogContent dividers>
				<Box className=''></Box>
			</DialogContent>
		</Dialog>
	);
};
