import React, { Fragment, useEffect, useRef, useState } from 'react';
import { OKRButton } from './GoalsButton';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import LinearLoader from '../../Common/Loader';
import { DrawerTransitionSetting } from '../../../config/utils';
import { CallOutTooltip } from '../../OkrAction/CallOutTooltip';
import { useTranslation } from 'react-i18next';
import { getLocalStorageItem } from '../../../services/StorageService';
import { defaultCalloutProps } from '../../../config/constant';
import { DefaultIcon } from '../../../config/svg/CommonSvg';

interface TransitionDurationProps {
	enter?: number;
	exit?: number;
}
interface OKRDrawerProps {
	drawerClassName?: string;
	open?: boolean;
	transitionDuration?: TransitionDurationProps;
	headerTitle?: any;
	children?: React.ReactNode;
	moreButton?: React.ReactNode;
	hideDefaultButton?: Boolean;
	handleDrawerClose?: (event: any) => void;
	handleSaveClick?: (event: any) => void;
	handleCancelClick?: (event: any) => void;
	isSaveButtonDisabled?: boolean;
	loader?: boolean;
	cancelBtnText?: String;
	saveButtonText?: String;
	cancelBtnClass?: string;
	cancelBtnIcon?: React.ReactNode;
	isCancelButtonDisabled?: boolean;
	showToggle?: boolean;
	toggleText?: any;
	toggleClicked?: (event: any) => void;
	toggleValue?: any;
	showBackButton?: boolean;
	backButton?: any;
	headerPostFix?: any;
	hideCloseIcon?: boolean;
	showSubmitCallouts?: any;
	activeOnboardingPanel?: any;
	handlePrevForSubmit?: () => void;
	setShowSubmitCallouts?: (value: boolean) => void;
	isAnyDrawerOpened?: any;
	appDrawerInfo?: any;
	nextButtonTooltip?: any;
	drawerHead?: any;
	apiCallComplete?: any;
	headerAction?: React.ReactNode;
	isFooterVisible?: boolean;
}

export const OKRDrawer: React.FC<OKRDrawerProps> = (props) => {
	const {
		drawerClassName,
		open,
		headerTitle,
		children,
		moreButton,
		hideDefaultButton = false,
		handleDrawerClose,
		handleSaveClick,
		handleCancelClick,
		isSaveButtonDisabled,
		loader,
		cancelBtnText,
		saveButtonText,
		nextButtonTooltip,
		cancelBtnClass,
		cancelBtnIcon,
		isCancelButtonDisabled,
		showBackButton,
		backButton,
		headerPostFix,
		showSubmitCallouts,
		activeOnboardingPanel,
		handlePrevForSubmit,
		setShowSubmitCallouts,
		drawerHead = true,
		isAnyDrawerOpened,
		appDrawerInfo,
		isFooterVisible = true,
	} = props;
	const { t } = useTranslation();
	const initialCallout = defaultCalloutProps;
	const [callOut, setCallOut] = useState(initialCallout);
	const [anchorElCallouts, setAnchorElCallouts] = useState(null);
	const saveButtonRef: any = useRef();

	useEffect(() => {
		if (props.headerTitle === 'Objective Attributes' && getLocalStorageItem('showCallouts') && showSubmitCallouts) {
			setAnchorElCallouts(saveButtonRef.current);
			setCallOut({
				open: true,
				text: `${t('submitGuidedText')}`,
				placement: 'top-start',
				classname: 'submitGuidedText',
				currentCallout: 'okrSubmit',
				currentCalloutIndex: 0,
				prev: true,
				next: false,
				done: true,
				tooltipIcon: <DefaultIcon />,
			});
		} else {
			setAnchorElCallouts(null);
			setCallOut(initialCallout);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [showSubmitCallouts]);

	useEffect(() => {
		if (activeOnboardingPanel === 'okrDrawer' && getLocalStorageItem('showCallouts') === 'true') {
			setShowSubmitCallouts && setShowSubmitCallouts(false);
			setAnchorElCallouts(null);
			setCallOut(initialCallout);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [activeOnboardingPanel]);

	useEffect(() => {
		if (isAnyDrawerOpened) {
			if (open) {
				isAnyDrawerOpened({
					...appDrawerInfo,
					isDrawerOpened: true,
				});
			}
		}
	}, [open]);

	// Prevent body scroll when drawer is open
	useEffect(() => {
		if (open) {
			document.body.style.overflow = 'hidden';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [open]);

	const duration = DrawerTransitionSetting.enter;

	return (
		<>
			{/* Backdrop */}
			{open && (
				<div
					className='MuiBackdrop-root'
					style={{
						position: 'fixed',
						inset: 0,
						backgroundColor: 'rgba(0, 0, 0, 0.5)',
						zIndex: 1200,
						transition: `opacity ${duration}ms`,
					}}
					onClick={handleDrawerClose}
				/>
			)}
			{/* Drawer */}
			<div
				className={`MuiDrawer-root MuiDrawer-modal ${drawerClassName || 'main-drawer-panel main-drawer-titlepanel'}`}
				style={{
					position: 'fixed',
					top: 0,
					right: 0,
					bottom: 0,
					zIndex: 1200,
					transform: open ? 'translateX(0)' : 'translateX(100%)',
					transition: `transform ${duration}ms cubic-bezier(0, 0, 0.2, 1)`,
					visibility: open ? 'visible' : 'hidden',
				}}
			>
				<div
					className='MuiPaper-root MuiDrawer-paper MuiDrawer-paperAnchorRight MuiPaper-elevation16'
					style={{ height: '100%', display: 'flex', flexDirection: 'column', outline: 0 }}
				>
					<button
						className='MuiButtonBase-root MuiButton-root MuiButton-text drawer-close-btn'
						id='drawer-close-btn'
						onClick={handleDrawerClose}
						type='button'
					>
						<span className='MuiButton-label'>
							<RightArrowIcon />
						</span>
					</button>
					<div
						className='drawer-area'
						style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}
					>
						{drawerHead && (
							<div className='drawer-head'>
								<div className='drawer-title'>
									<h3 className='MuiTypography-root MuiTypography-h3'>
										{headerTitle || ''}
										{headerPostFix && (
											<span id='assign-target-value'>
												({headerPostFix.icon} {t('krTargetLabel')}{' '}
												{`${headerPostFix?.krStartValue || 0} - ${headerPostFix.value}`})
											</span>
										)}
									</h3>
								</div>
							</div>
						)}
						{loader && <LinearLoader />}
						<div className='drawer-content' style={{ flex: 1, overflow: 'auto' }}>
							{children}
						</div>
						{isFooterVisible && (
							<div className='drawer-footer-actions' style={{ display: 'flex', justifyContent: 'flex-end' }}>
								<div>
									{Boolean(showBackButton) && backButton}
									<>
										{!Boolean(hideDefaultButton) && !Boolean(showBackButton) ? (
											<OKRButton
												icon={cancelBtnIcon}
												disabled={isCancelButtonDisabled || false}
												className={cancelBtnClass || 'btn-link'}
												id={'btn-cancel'}
												text={cancelBtnText || 'Cancel'}
												handleClick={handleCancelClick}
											/>
										) : (
											<></>
										)}
									</>
								</div>
								<div className='display-flex'>
									{Boolean(showBackButton) && (
										<>
											{!Boolean(hideDefaultButton) ? (
												<OKRButton
													icon={cancelBtnIcon}
													disabled={isCancelButtonDisabled || false}
													className={cancelBtnClass || 'btn-link'}
													id={'btn-cancel'}
													text={cancelBtnText || 'Cancel'}
													handleClick={handleCancelClick}
												/>
											) : (
												<></>
											)}
										</>
									)}
									{!Boolean(hideDefaultButton) ? (
										<div ref={saveButtonRef}>
											<OKRButton
												disabled={isSaveButtonDisabled || false}
												title={
													activeOnboardingPanel === 'memberListDrawer' &&
													isSaveButtonDisabled &&
													saveButtonText === 'Next'
														? nextButtonTooltip
														: ''
												}
												className='btn-primary'
												id={'btn-save'}
												text={saveButtonText || 'Save'}
												handleClick={handleSaveClick}
												buttonType={
													activeOnboardingPanel === 'memberListDrawer' &&
													isSaveButtonDisabled &&
													saveButtonText === 'Next'
														? 'disableButtonTooltip'
														: ''
												}
											/>
										</div>
									) : (
										<></>
									)}
									{moreButton}
								</div>
							</div>
						)}
					</div>

					<CallOutTooltip
						open={callOut.open}
						anchorEl={anchorElCallouts}
						setAnchorEl={setAnchorElCallouts}
						setCallOut={setCallOut}
						text={t(callOut.text)}
						placement={callOut.placement}
						classname={callOut.classname}
						handlePrev={() => {
							setShowSubmitCallouts && setShowSubmitCallouts(false);
							setAnchorElCallouts(null);
							setCallOut(initialCallout);
							handlePrevForSubmit && handlePrevForSubmit();
						}}
						handleNext={() => {}}
						showNext={callOut.next}
						showPrevious={callOut.prev}
						showDone={callOut.done}
						activeOnboardingPanel={activeOnboardingPanel}
					/>
				</div>
			</div>
		</>
	);
};
