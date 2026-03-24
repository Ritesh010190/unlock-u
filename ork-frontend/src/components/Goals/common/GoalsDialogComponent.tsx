import React from 'react';
import DOMPurify from 'dompurify';
import { useTranslation } from 'react-i18next';
import { DrawerTransitionSetting } from '../utils/goalUtils';
import { AdminAlertUnsavedIcon } from '../assets/icons/CommonSvgIcon';
import { ErrorIcon } from '../assets/icons/formElementIcons';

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
				style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
				onClick={handleCloseModal}
			/>
			<div
				className='relative z-[1] bg-white rounded-lg shadow-2xl p-5 min-w-[432px] max-w-[432px]'
				role='dialog'
				style={{ animation: `slideDown ${DrawerTransitionSetting.enter}ms ease-out` }}
			>
				<div className='p-0 flex flex-col items-center text-center'>
					<AdminAlertUnsavedIcon />
					{module === 'information' ? (
						<p
							className='text-okr-base text-okr-secondary1 pb-8 m-0'
							id='alert-dialog-slide-description'
							dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(message) }}
						/>
					) : module === 'threeButtons' ? (
						<div className='three-buttons-dialog'>
							<div className='three-buttons-text'>
								<p className='text-okr-base'>{headingText}</p>
								<p className='text-okr-base'>{subHeading}</p>
							</div>
						</div>
					) : (
						<>
							<div className='delete-dialog-inner'>
								<div className='delete-confirm-text'>
									<p className='text-okr-base'>{headingText}</p>
									<p className='text-okr-base'>{subHeading}</p>
								</div>
								<div className='delete-confirm-text-field'>
									<p className='text-okr-base'>
										{confirmMsg || t('toConfirmEnter')}
										<strong> {matchString}!</strong>
									</p>
									<div
										className={`w-full helperText-bottom ${
											errorMessage ? 'error' : ''
										}`}
									>
										<div className='w-full'>
											<input
												type='text'
												className='w-full border border-okr-input-field rounded px-3 py-2 text-okr-base outline-none focus:border-okr-primary'
												value={userInputValue}
												name='deleteInput'
												onChange={(e) => {
													setInputValue(e.target.value);
													setErrorMessage('');
												}}
											/>
										</div>
										{errorMessage && (
											<p className='text-red-500 text-okr-h6 flex items-center gap-1 mt-1'>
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
				<div className='p-0 flex justify-center'>
					{!isCancel ? (
						<>
							{module === 'confirmation' || module === 'defaultKR' ? (
								<>
									<button
										className='btn-link border-0 bg-transparent cursor-pointer inline-flex items-center justify-center'
										onClick={handleUserConfirmation}
										type='button'
									>
										<span className='flex items-center'>{getButtonText(1)}</span>
									</button>
									<button
										className='btn-primary border-0 cursor-pointer inline-flex items-center justify-center'
										onClick={(e) => handleCloseModal(e, 1)}
										type='button'
									>
										<span className='flex items-center'>{getButtonText(2)}</span>
									</button>
								</>
							) : module === 'threeButtons' ? (
								<div className='three-button-dialog-actions'>
									<div className='dialog-actions-top'>
										<button
											className='btn-link border-0 bg-transparent cursor-pointer inline-flex items-center justify-center'
											onClick={() => props.onSecond && props.onSecond()}
											type='button'
										>
											<span className='flex items-center'>{getButtonText(2)}</span>
										</button>
										<button
											className='btn-link border-0 bg-transparent cursor-pointer inline-flex items-center justify-center'
											onClick={() => props.onThird && props.onThird()}
											type='button'
										>
											<span className='flex items-center'>{getButtonText(3)}</span>
										</button>
									</div>
									<button
										className='btn-primary border-0 cursor-pointer inline-flex items-center justify-center'
										onClick={() => props.onFirst && props.onFirst()}
										type='button'
									>
										<span className='flex items-center'>{getButtonText(1)}</span>
									</button>
								</div>
							) : (
								<>
									<button
										className='btn-link border-0 bg-transparent cursor-pointer inline-flex items-center justify-center'
										onClick={(e) => handleCloseModal(e, 2)}
										type='button'
									>
										<span className='flex items-center'>{getButtonText(1)}</span>
									</button>
									<button
										className='btn-primary border-0 cursor-pointer inline-flex items-center justify-center'
										onClick={(e) => handleCloseModal(e, 1)}
										type='button'
									>
										<span className='flex items-center'>{getButtonText(2)}</span>
									</button>
								</>
							)}
						</>
					) : (
						<button
							className='btn-primary border-0 cursor-pointer inline-flex items-center justify-center'
							onClick={(e) => handleCloseModal(e, 2)}
							type='button'
						>
							<span className='flex items-center'>{t('okLabel')}</span>
						</button>
					)}
				</div>
			</div>
		</div>
	);
};
