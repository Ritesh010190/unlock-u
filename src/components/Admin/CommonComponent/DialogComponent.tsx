import {
	Dialog,
	TextField,
	Slide,
	DialogContent,
	DialogActions,
	DialogContentText,
	Typography,
	Button,
	Box,
} from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { AlertUnsavedIcon } from '../../../config/svg/GlobalSvg';
import { DrawerTransitionSetting } from '../../../config/utils';

interface ConfirmDialogProps {
	className?: string;
	handleCancelClick: (event: any) => void;
	handleConfirmClick: () => void;
	handleDelete: (event: any) => void;
	// inputValue: string;
	openDialog: boolean;
	matchString: string;
}

export const DialogComponent: React.FC<any> = (props: any) => {
	const { message, handleConfirmClick, matchString, handleCloseModal, modalOpen, module, isCancel } = props;

	const [userInputValue, setInputValue] = React.useState<string>('');
	const { t } = useTranslation();
	const [errorMessage, setErrorMessage] = React.useState<any>('');

	React.useEffect(() => {
		return () => {
			setErrorMessage('');
			setInputValue('');
		};
	}, [modalOpen]);

	const handleUserConfirmation = () => {
		if (userInputValue.toLowerCase() === matchString.toLowerCase()) {
			handleConfirmClick();
		} else {
			setErrorMessage('Try again');
		}
	};

	const getButtonText = (type: any) => {
		if (module === 'information') {
			return type === 1 ? t('cancelBtn') : t('yesLabel');
		} else if (module === 'confirmation') {
			return type === 1 ? t('delete') : t('Cancel');
		}
	};

	return (
		<React.Fragment>
			<Dialog
				className='default-dialog'
				open={modalOpen}
				transitionDuration={DrawerTransitionSetting}
				onClose={handleCloseModal}
			>
				<DialogContent>
					<AlertUnsavedIcon />
					{module === 'information' ? (
						<DialogContentText
							id='alert-dialog-slide-description'
							dangerouslySetInnerHTML={{ __html: message }}
						></DialogContentText>
					) : (
						<React.Fragment>
							<Box>
								<Typography>{t('deletingRole')}</Typography>
								<Typography>{t('UserNotLogin')}</Typography>
								<Typography>{t('toConfirmEnter', { stringToMatch: matchString })}</Typography>
							</Box>
							<TextField value={userInputValue} name='deleteInput' error={errorMessage} onChange={(e) => setInputValue(e.target.value)} />
						</React.Fragment>
					)}
				</DialogContent>
				<DialogActions>
					{!isCancel ? (
						<React.Fragment>
							{module === 'confirmation' ? (
								<React.Fragment>
									<Button className='button-blue-text' onClick={handleUserConfirmation} color='primary'>
										{getButtonText(1)}
									</Button>
									<Button className='button-blue-filled' onClick={(e) => handleCloseModal(e, 1)} color='primary'>
										{getButtonText(2)}
									</Button>
								</React.Fragment>
							) : (
								<React.Fragment>
									<Button className='button-blue-text' onClick={(e) => handleCloseModal(e, 2)} color='primary'>
										{getButtonText(1)}
									</Button>
									<Button className='button-blue-filled' onClick={(e) => handleCloseModal(e, 1)} color='primary'>
										{getButtonText(2)}
									</Button>
								</React.Fragment>
							)}
						</React.Fragment>
					) : (
						<Button className='button-blue-filled' onClick={(e) => handleCloseModal(e, 2)} color='primary'>
							{t('okLabel')}
						</Button>
					)}
				</DialogActions>
			</Dialog>
		</React.Fragment>
	);
};
