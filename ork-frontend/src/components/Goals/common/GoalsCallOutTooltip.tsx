import React, { useState } from 'react';
import DOMPurify from 'dompurify';
import { NativePopper, NativeGrow } from '../utils/NativeMui';
import { useClickAway } from '../hooks/useClickAway';
import { CancelIcon } from '../assets/icons/Action';
import { OKRButton } from './GoalsButton';
import { WavingHandIcon } from '../assets/icons/CommonSvg';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../utils/storage';
import AlertDialog from './GoalsDialog';
import { useTranslation } from 'react-i18next';

export const CallOutTooltip: React.FC<any> = (props) => {
	const { open, iconForText, handlePrev, handleNext, showPrevious = false, showNext = false, showDone = false } = props;
	const { t } = useTranslation();
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '' });

	const handleCloseAlert = () => {
		setModalProps({
			open: true,
			type: 'callout',
			message: t('guideMeAlertText'),
		});
	};
	const handleClose = () => {
		props.setAnchorEl(null);
		props.setCallOut({ open: false, text: '' });
	};
	const handleCloseModal = (event: any, type: Number) => {
		if (type === 1) {
			handleClose();
			removeLocalStorageItem('showCallouts');
		}
		setModalProps({ open: false, type: '', message: '' });
	};

	const clickAwayRef = useClickAway<HTMLDivElement>(() => {
		if (!getLocalStorageItem('showCallouts')) {
			props.setAnchorEl(null);
			props.setCallOut({ open: false, text: '' });
		}
	});

	return (
		<>
			<NativePopper
				className={iconForText ? props.classname : `callout-tooltip ${props.classname}`}
				open={open}
				anchorEl={props.anchorEl}
				placement={props.placement || 'bottom-start'}
				transition
			>
				{({ TransitionProps }: any) => (
					<NativeGrow {...TransitionProps}>
						<div ref={clickAwayRef}>
							<OKRButton className='cancel-btn' icon={<CancelIcon />} handleClick={handleCloseAlert} />
							{props.tooltipIcon && (
								<p className='text-okr-base tooltip-icon'>{props.tooltipIcon}</p>
							)}
							<p className='text-okr-base'>
								{iconForText && <WavingHandIcon />}
								<span dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(props.text) }}></span>
							</p>
							<div
								className={`callout-btn ${
									(showNext && showPrevious) || (showDone && showPrevious)
										? ''
										: showNext || showDone
										? 'callout-btn-onlysingle'
										: ''
								}`}
							>
								{showPrevious && <OKRButton className='prev-btn' text={t('prevText')} handleClick={handlePrev} />}
								{showNext && <OKRButton className='next-btn' text={t('NextText')} handleClick={handleNext} />}
								{showDone && (
									<OKRButton
										className='done-btn'
										text={t('gotItText')}
										handleClick={() => {
											handleClose();
											setLocalStorageItem(props.activeOnboardingPanel + 'calloutDone', true);
										}}
									/>
								)}
							</div>
						</div>
					</NativeGrow>
				)}
			</NativePopper>
			{modalProps.open && (
				<AlertDialog
					module={'calloutOnboarding'}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
