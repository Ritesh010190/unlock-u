import React, { Fragment, useEffect } from 'react';
import { AlertUnsavedIcon, AlertDeleteIcon, OneToOneIcon, AlertSavedIcon } from '../../../config/svg/GlobalSvg';
import { useTranslation } from 'react-i18next';
import { DrawerTransitionSetting } from '../../../config/utils';

export default function AlertDialog(props: any) {
	const { message, handleCloseModal, modalOpen, module, isCancel, showDownload, handleDownloadUserList } = props;
	const { t } = useTranslation();

	const getButtonText = (type: number) => {
		if (module === 'createMyGoal') return type === 1 ? t('yesLabel') : t('noLabel');
		if (module === 'changePassword') return type === 1 ? t('cancelBtn') : t('proceedBtn');
		if (module === 'nudgeTeam') return type === 1 ? t('noLabel') : t('yesLabel');
		if (module === 'goalAttribute') return type === 1 ? t('noLabel') : t('yesLabel');
		if (module === 'accept') return type === 1 ? t('closeLabel') : t('okLabel');
		if (module === 'deleteMyObjective') return type === 1 ? t('yesLabel') : t('noLabel');
		if (module === 'deleteKR') return type === 1 ? t('delete') : t('ignore');
		if (module === 'calloutOnboarding') return type === 1 ? t('noLabel') : t('yesLabel');
		if (module === 'relogin') return type === 1 ? '' : t('reloginLabel');
		return type === 1 ? t('noLabel') : t('yesLabel');
	};

	// Lock body scroll when open
	useEffect(() => {
		if (modalOpen) {
			document.body.style.overflow = 'hidden';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [modalOpen]);

	if (!modalOpen) return null;

	const dialogClassName = `default-dialog ${
		module === 'relogin' ? 'relogin-dialog' : module === 'goalCycleCreateDownloadUser' ? 'goal-cycle-dialog' : ''
	}`;

	return (
		<div
			className={dialogClassName}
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
			{/* Backdrop */}
			<div
				className='MuiBackdrop-root'
				style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
				onClick={(e) => handleCloseModal(e, module === 'deleteMyObjective' ? 1 : 2)}
			/>
			{/* Dialog Paper */}
			<div
				className='MuiDialog-paper'
				role='dialog'
				aria-labelledby='alert-dialog-slide-title'
				aria-describedby='alert-dialog-slide-description'
				style={{ position: 'relative', zIndex: 1, animation: `slideDown ${DrawerTransitionSetting.enter}ms ease-out` }}
			>
				<div className='MuiDialogContent-root'>
					{module === 'oneToOne' ? (
						<OneToOneIcon />
					) : module === 'delete' ? (
						<AlertDeleteIcon />
					) : module === 'saveAndAdd' ? (
						<AlertSavedIcon />
					) : (
						<AlertUnsavedIcon />
					)}
					<p
						className='MuiTypography-root MuiDialogContentText-root MuiTypography-body1 MuiTypography-colorTextSecondary'
						id='alert-dialog-slide-description'
						dangerouslySetInnerHTML={{ __html: message }}
					/>
					{showDownload && <span onClick={() => handleDownloadUserList()}>{t('downloadUsersList')}</span>}
				</div>

				<div className='MuiDialogActions-root'>
					{!isCancel ? (
						<Fragment>
							{module === 'deleteMyObjective' ? (
								<>
									<button
										className='MuiButtonBase-root MuiButton-root MuiButton-text btn-link'
										onClick={(e) => handleCloseModal(e, 1)}
										type='button'
									>
										<span className='MuiButton-label'>{getButtonText(2)}</span>
									</button>
									<button
										className='MuiButtonBase-root MuiButton-root MuiButton-text btn-primary'
										onClick={(e) => handleCloseModal(e, 2)}
										type='button'
									>
										<span className='MuiButton-label'>{getButtonText(1)}</span>
									</button>
								</>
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
						</Fragment>
					) : (
						<button
							className='MuiButtonBase-root MuiButton-root MuiButton-text btn-primary'
							onClick={(e) => handleCloseModal(e, module === 'soPerspective' ? 1 : 2)}
							type='button'
						>
							<span className='MuiButton-label'>{t('okLabel')}</span>
						</button>
					)}
				</div>
			</div>
		</div>
	);
}
