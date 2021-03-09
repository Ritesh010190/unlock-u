import React, { useRef, useState, Fragment, useEffect } from 'react';
import { Box, Button, Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { AddIconSvg, LockIcon } from '../../../config/svg/CommonSvg';
import { getLocalStorageItem } from '../../../services/StorageService';
import { GoalsActionItem } from './GoalsActionItem';
import { isCurrentCycle } from '../../../config/utils';
import AlertDialog from '../../Common/Dialog';
import SearchView from '../../MyGoal/SearchView';
import PersonalFeedbackMenu from '../../PersonalFeedback';
import { PeopleHeader } from './PeopleHeader';
import { PersonalFeedbackAction } from './PersonalFeedbackAction';
import './style.scss';

export const PageHeader: React.FC<any> = (props) => {
	const { enqueueSnackbar } = useSnackbar();
	const {
		showAddGoalForm,
		listOkrResult,
		t,
		year,
		currentCycleId,
		listOkrSuccess,
		scrollTo,
		isLocked,
		showArchiveList,
		setShowAlignGoal,
	} = props;
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [open, setOpen] = useState<boolean>(false);
	const [isUnLockRequested, setIsUnLockRequested] = useState<Boolean>(false);
	const [modalProps, setModalProps] = useState<any>({ open: false, message: '' });
	const anchorRef = useRef<HTMLButtonElement>(null);
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const currentYear: any = getLocalStorageItem('year') || null;
	const currentUser = getLocalStorageItem('currentUser')
		? JSON.parse(getLocalStorageItem('currentUser') || '{}')
		: null;

	useEffect(() => {
		return () => {
			closePopup();
		};
	}, [props]);
	useEffect(() => {
		window.addEventListener('scroll', scrollPeopleHeader);
		return () => {
			window.removeEventListener('scroll', scrollPeopleHeader);
		};
	});

	/**
	 *
	 * @param event
	 */
	const handleToggle = (event: React.MouseEvent<HTMLElement>) => {
		if (year !== currentYear) {
			window.location.reload();
			setAnchorEl(null);
			setOpen(false);
		} else {
			setAnchorEl(anchorEl ? null : event.currentTarget);
			setOpen(anchorEl ? false : true);
		}
	};

	/**
	 *
	 */
	const closePopup = () => {
		setAnchorEl(null);
		setOpen(false);
	};

	/**
	 *
	 */
	const sendUnlockRequest = () => {
		setModalProps({
			open: true,
			message: isUnLockRequested ? t('request4AlreadyRaised') : t('request4Editing'),
			unlockRequest: true,
		});
	};

	const handleCloseModal = async (e: any, type: any) => {
		if (type === 1) {
			const data = {
				year: currentYear,
				cycle: currentCycleId,
				employeeId: userDetail.employeeId,
			};
			try {
				setModalProps({ open: false });
				const response = await props.unlockRequest(data);
				if (response.data.status === 200) {
					setIsUnLockRequested(true);
					enqueueSnackbar(response.data.messageList.unlockStatus, {
						variant: 'success',
						autoHideDuration: 5000,
					});
				} else {
					enqueueSnackbar(t('unlockRequest'), {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
			} catch (err) {
				enqueueSnackbar(t('unlockRequest'), {
					variant: 'error',
					autoHideDuration: 5000,
				});
			}
		}

		setModalProps({ open: false, message: '' });
	};
	const scrollPeopleHeader = (e: any) => {
		const objElement = document.getElementById('goal-header');
		const wrapElement = document.getElementById('wrap-container');

		if (window.pageYOffset > 30) {
			objElement?.classList.add('sticky-header');
			wrapElement?.classList.add('sticky-wrapelement');
		} else {
			objElement?.classList.remove('sticky-header');
			wrapElement?.classList.remove('sticky-wrapelement');
		}
	};
	return (
		<Fragment>
			{/* {!showArchiveList && ( */}
			<Box
				className='content-header'
				display='flex'
				alignItems='center'
				justifyContent='space-between'
				id='goal-header'
			>
				{listOkrSuccess === 'success' && (
					<Fragment>
						<Box className='content-header-left'>
							{!currentUser && (
								<Fragment>
									<Box className='header-title'>
										<Typography variant='h2' className='my-name'>
											Hi, {userDetail.firstName}
										</Typography>
										<Typography>
											{listOkrResult && listOkrResult.welcomeMessage ? listOkrResult.welcomeMessage : ''}
										</Typography>
									</Box>
								</Fragment>
							)}
							{listOkrResult && currentUser && (
								<PeopleHeader {...props} currentUser={currentUser} listOkrResult={listOkrResult} />
							)}
						</Box>
						<Box className={`content-header-right ${props.showAddGoal ? 'create-form-display' : ''}`}>
							{listOkrResult && listOkrResult.isLocked && !currentUser && (
								<Button
									disabled={currentUser ? true : false}
									className='download-btn lockPurple'
									onClick={() => sendUnlockRequest()}
								>
									<LockIcon />
								</Button>
							)}
							{listOkrResult && !currentUser && (
								<PersonalFeedbackMenu {...props} loggedInUser={!currentUser} userDetail={userDetail} />
							)}
							{listOkrResult && currentUser && (
								<PersonalFeedbackAction {...props} loggedInUser={!currentUser} userDetail={userDetail} />
							)}
							{!isLocked && !currentUser && isCurrentCycle() && (
								<Button
									className={open ? 'add-btn active' : 'add-btn'}
									color='primary'
									ref={anchorRef}
									onClick={handleToggle}
								>
									<AddIconSvg />
								</Button>
							)}

							<GoalsActionItem
								open={open}
								anchorEl={anchorEl}
								closePopup={closePopup}
								{...props}
								setShowAlignGoal={setShowAlignGoal}
								showAddGoalForm={showAddGoalForm}
								scrollTo={scrollTo}
							/>

							{modalProps.open && (
								<AlertDialog
									module='myGoal'
									message={modalProps.message}
									handleCloseModal={handleCloseModal}
									modalOpen={modalProps.open}
								/>
							)}
						</Box>
					</Fragment>
				)}
			</Box>
			{/* )} */}
		</Fragment>
	);
};
