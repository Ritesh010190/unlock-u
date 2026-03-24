import React, { Fragment, useEffect } from 'react';
import DOMPurify from 'dompurify';
import { AlertUnsavedIcon, AlertDeleteIcon, OneToOneIcon, AlertSavedIcon } from '../assets/icons/GlobalSvg';
import { useTranslation } from 'react-i18next';
import { DrawerTransitionSetting } from '../utils/goalUtils';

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
				style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
				onClick={(e) => handleCloseModal(e, module === 'deleteMyObjective' ? 1 : 2)}
			/>
			{/* Dialog Paper */}
			<div
				className='relative z-[1] bg-white rounded-lg shadow-2xl p-5 min-w-[432px] max-w-[432px]'
				role='dialog'
				aria-labelledby='alert-dialog-slide-title'
				aria-describedby='alert-dialog-slide-description'
				style={{ animation: `slideDown ${DrawerTransitionSetting.enter}ms ease-out` }}
			>
				<div className='p-0 flex flex-col items-center text-center'>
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
						className='text-okr-base text-okr-secondary1 pb-8 m-0'
						id='alert-dialog-slide-description'
						dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(message) }}
					/>
					{showDownload && <span onClick={() => handleDownloadUserList()}>{t('downloadUsersList')}</span>}
				</div>

				<div className='p-0 flex justify-center'>
					{!isCancel ? (
						<Fragment>
							{module === 'deleteMyObjective' ? (
								<>
									<button
										className='btn-link border-0 bg-transparent cursor-pointer inline-flex items-center justify-center'
										onClick={(e) => handleCloseModal(e, 1)}
										type='button'
									>
										<span className='flex items-center'>{getButtonText(2)}</span>
									</button>
									<button
										className='btn-primary border-0 cursor-pointer inline-flex items-center justify-center'
										onClick={(e) => handleCloseModal(e, 2)}
										type='button'
									>
										<span className='flex items-center'>{getButtonText(1)}</span>
									</button>
								</>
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
						</Fragment>
					) : (
						<button
							className='btn-primary border-0 cursor-pointer inline-flex items-center justify-center'
							onClick={(e) => handleCloseModal(e, module === 'soPerspective' ? 1 : 2)}
							type='button'
						>
							<span className='flex items-center'>{t('okLabel')}</span>
						</button>
					)}
				</div>
			</div>
		</div>
	);
}
