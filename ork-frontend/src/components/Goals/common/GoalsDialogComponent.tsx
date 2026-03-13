import React from 'react';
import { useTranslation } from 'react-i18next';
import { DrawerTransitionSetting } from '../../../config/utils';
import { AdminAlertUnsavedIcon } from '../../../config/svg/CommonSvgIcon';
import { ErrorIcon } from '../../../config/svg/formElementIcons';

export const DialogComponent: React.FC<any> = (props: any) => {
	const {
		message,
		handleConfirmClick,
		matchString,
		handleCloseModal,
		modalOpen,
		module,
		isCancel,
		headingText,
		subHeading,
		dialogFor = '',
		confirmMsg = '',
		threeButtonText = { first: '', second: '', third: '' },
	} = props;
	const [userInputValue, setInputValue] = React.useState<string>('');
	const { t } = useTranslation();
	const [errorMessage, setErrorMessage] = React.useState<any>('');

	React.useEffect(() => {
		return () => {
			setErrorMessage('');
			setInputValue('');
		};
	}, [modalOpen]);

	React.useEffect(() => {
		if (modalOpen) {
			document.body.style.overflow = 'hidden';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [modalOpen]);

	const handleUserConfirmation = () => {
		if (userInputValue.toLowerCase() === matchString.toLowerCase()) {
			handleConfirmClick();
		} else {
			setErrorMessage(`Incorrect input! Please type ${matchString}.`);
		}
	};

	const getButtonText = (type: any) => {
		if (dialogFor === 'unlockUsers') return type === 1 ? t('unlockLabel') : t('cancelBtn');
		if (module === 'information') return type === 1 ? t('noLabel') : t('yesLabel');
		if (module === 'confirmation') return type === 1 ? t('delete') : t('cancelBtn');
		if (module === 'defaultKR') return type === 1 ? 'Change' : t('cancelBtn');
		if (module === 'threeButtons') {
			if (type === 1) return threeButtonText.first || 'First';
			if (type === 2) return threeButtonText.second || 'Second';
			if (type === 3) return threeButtonText.third || 'Third';
		}
	};

	if (!modalOpen) return null;

	return (
		<div
			className={`default-dialog ${module === 'confirmation' || module === 'defaultKR' ? 'delete-dialog-box' : ''} ${
				module === 'threeButtons' ? 'three-button-dialog-box' : ''
			}`}
			role='presentation'
			style={{
				position: 'fixed',
				inset: 0,
				zIndex: 99999,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			<div
				className='MuiBackdrop-root'
				style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
				onClick={handleCloseModal}
			/>
			<div
				className='MuiDialog-paper'
				role='dialog'
				style={{ position: 'relative', zIndex: 1, animation: `slideDown ${DrawerTransitionSetting.enter}ms ease-out` }}
			>
				<div className='MuiDialogContent-root'>
					<AdminAlertUnsavedIcon />
					{module === 'information' ? (
						<p
							className='MuiTypography-root MuiDialogContentText-root MuiTypography-body1'
							id='alert-dialog-slide-description'
							dangerouslySetInnerHTML={{ __html: message }}
						/>
					) : module === 'threeButtons' ? (
						<div className='three-buttons-dialog'>
							<div className='three-buttons-text'>
								<p className='MuiTypography-root MuiTypography-body1'>{headingText}</p>
								<p className='MuiTypography-root MuiTypography-body1'>{subHeading}</p>
							</div>
						</div>
					) : (
						<>
							<div className='delete-dialog-inner'>
								<div className='delete-confirm-text'>
									<p className='MuiTypography-root MuiTypography-body1'>{headingText}</p>
									<p className='MuiTypography-root MuiTypography-body1'>{subHeading}</p>
								</div>
								<div className='delete-confirm-text-field'>
									<p className='MuiTypography-root MuiTypography-body1'>
										{confirmMsg || t('toConfirmEnter')}
										<strong> {matchString}!</strong>
									</p>
									<div
										className={`MuiFormControl-root MuiTextField-root helperText-bottom ${
											errorMessage ? 'Mui-error' : ''
										}`}
									>
										<div className='MuiInputBase-root MuiInput-root'>
											<input
												type='text'
												className='MuiInputBase-input MuiInput-input'
												value={userInputValue}
												name='deleteInput'
												onChange={(e) => {
													setInputValue(e.target.value);
													setErrorMessage('');
												}}
											/>
										</div>
										{errorMessage && (
											<p className='MuiFormHelperText-root Mui-error'>
												<ErrorIcon />
												{errorMessage}
											</p>
										)}
									</div>
								</div>
							</div>
						</>
					)}
				</div>
				<div className='MuiDialogActions-root'>
					{!isCancel ? (
						<>
							{module === 'confirmation' || module === 'defaultKR' ? (
								<>
									<button
										className='MuiButtonBase-root MuiButton-root MuiButton-text btn-link'
										onClick={handleUserConfirmation}
										type='button'
									>
										<span className='MuiButton-label'>{getButtonText(1)}</span>
									</button>
									<button
										className='MuiButtonBase-root MuiButton-root MuiButton-text btn-primary'
										onClick={(e) => handleCloseModal(e, 1)}
										type='button'
									>
										<span className='MuiButton-label'>{getButtonText(2)}</span>
									</button>
								</>
							) : module === 'threeButtons' ? (
								<div className='three-button-dialog-actions'>
									<div className='dialog-actions-top'>
										<button
											className='MuiButtonBase-root MuiButton-root MuiButton-text btn-link'
											onClick={() => props.onSecond && props.onSecond()}
											type='button'
										>
											<span className='MuiButton-label'>{getButtonText(2)}</span>
										</button>
										<button
											className='MuiButtonBase-root MuiButton-root MuiButton-text btn-link'
											onClick={() => props.onThird && props.onThird()}
											type='button'
										>
											<span className='MuiButton-label'>{getButtonText(3)}</span>
										</button>
									</div>
									<button
										className='MuiButtonBase-root MuiButton-root MuiButton-text btn-primary'
										onClick={() => props.onFirst && props.onFirst()}
										type='button'
									>
										<span className='MuiButton-label'>{getButtonText(1)}</span>
									</button>
								</div>
							) : (
								<>
									<button
										className='MuiButtonBase-root MuiButton-root MuiButton-text btn-link'
										onClick={(e) => handleCloseModal(e, 2)}
										type='button'
									>
										<span className='MuiButton-label'>{getButtonText(1)}</span>
									</button>
									<button
										className='MuiButtonBase-root MuiButton-root MuiButton-text btn-primary'
										onClick={(e) => handleCloseModal(e, 1)}
										type='button'
									>
										<span className='MuiButton-label'>{getButtonText(2)}</span>
									</button>
								</>
							)}
						</>
					) : (
						<button
							className='MuiButtonBase-root MuiButton-root MuiButton-text btn-primary'
							onClick={(e) => handleCloseModal(e, 2)}
							type='button'
						>
							<span className='MuiButton-label'>{t('okLabel')}</span>
						</button>
					)}
				</div>
			</div>
		</div>
	);
};
