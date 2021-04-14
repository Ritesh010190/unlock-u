import React, { Fragment } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText } from '@material-ui/core';
import { AlertUnsavedIcon, AlertDeleteIcon, OneToOneIcon, AlertSavedIcon } from '../../config/svg/GlobalSvg';
import { useTranslation } from 'react-i18next';

export default function AlertDialog(props) {
	const { message, handleCloseModal, modalOpen, module, isCancel } = props;
	const { t } = useTranslation();
	const getButtonText = (type) => {
		if (module === 'createMyGoal') {
			return type === 1 ? t('noLabel') : t('yesLabel');
		} else if (module === 'changePassword') {
			return type === 1 ? t('cancelBtn') : t('proceedBtn');
		} else {
			return type === 1 ? t('cancelBtn') : t('yesLabel');
		}
	};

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
						<Button
							className='button-blue-text'
							onClick={(e) => handleCloseModal(e, module === 'createMyGoal' ? 1 : 2)}
							color='primary'
						>
							{getButtonText(1)}
						</Button>
						<Button
							className='button-blue-filled'
							onClick={(e) => handleCloseModal(e, module === 'createMyGoal' ? 2 : 1)}
							color='primary'
						>
							{getButtonText(2)}
						</Button>
					</Fragment>
				) : (
					<Button className='button-blue-filled' onClick={(e) => handleCloseModal(e, 2)} color='primary'>
						{t('okLabel')}
					</Button>
				)}
			</DialogActions>
		</Dialog>
	);
}
