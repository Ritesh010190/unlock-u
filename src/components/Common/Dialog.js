import React, { Fragment } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText } from '@material-ui/core';
import { AlertUnsavedIcon, AlertDeleteIcon, OneToOneIcon, AlertSavedIcon } from '../../config/svg/GlobalSvg';
import { useTranslation } from 'react-i18next';

export default function AlertDialog(props) {
	const { message, handleCloseModal, modalOpen, module, isCancel } = props;
	const { t } = useTranslation();
	return (
		<Dialog
			className='default-dialog'
			open={modalOpen}
			keepMounted
			onClose={(e) => handleCloseModal(e, 2)}
			aria-labelledby='alert-dialog-slide-title'
			aria-describedby='alert-dialog-slide-description'
		>
			<DialogContent>
				{module === 'oneToOne' ? (
					<OneToOneIcon />
				) : module === 'delete' ? (
					<AlertDeleteIcon />
				) : module === 'saveAndAdd' ? (
					<AlertSavedIcon />
				) : (
					<AlertUnsavedIcon />
				)}
				<DialogContentText id='alert-dialog-slide-description'>{message}</DialogContentText>
			</DialogContent>
			<DialogActions>
				{!isCancel ? (
					<Fragment>
						<Button className='submitBtn btn1' onClick={(e) => handleCloseModal(e, 1)} color='primary'>
							{module === 'changePassword' ? t('proceedBtn') : t('yesLabel')}
						</Button>
						<Button className='cancel-btn btn2' onClick={(e) => handleCloseModal(e, 2)} color='primary'>
							{module === 'changePassword' ? t('cancelBtn') : t('noLabel')}
						</Button>
					</Fragment>
				) : (
					<Button className='submitBtn btn1' onClick={(e) => handleCloseModal(e, 2)} color='primary'>
						{t('okLabel')}
					</Button>
				)}
			</DialogActions>
		</Dialog>
	);
}
