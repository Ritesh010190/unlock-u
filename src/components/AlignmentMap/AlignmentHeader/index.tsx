import React, { useRef, useState, Fragment, useEffect } from 'react';
import { Box, Button, ButtonGroup, List, ListItem, Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { AddIconSvg, LockIcon } from '../../../config/svg/CommonSvg';
import { getLocalStorageItem } from '../../../services/StorageService';
import { isCurrentCycle } from '../../../config/utils';
import AlertDialog from '../../Common/Dialog';
import PersonalFeedbackMenu from '../../PersonalFeedback';
import './style.scss';
import { useTranslation } from 'react-i18next';
import { AlignmentMapTabPanel, AlignmentMapTabs } from './AlignmentMapTabs';
import { OKRButton } from '../../Common/OKRButton';
import { CompactIcon, ExpandIcon, RelaxedIcon, UltraCompactIcon } from '../../../config/svg/MyGoalSvg';
import { AlignmentMapSecondaryTabs } from './AlignmentMapSecondaryTabs';
import { GoalsActionItem } from './GoalsActionItem';

export const AlignmentHeader: React.FC<any> = (props) => {
	const { enqueueSnackbar } = useSnackbar();
	const {
		showAddGoalForm,
		listOkrResult,
		year,
		currentCycleId,
		listOkrSuccess,
		scrollTo,
		isLocked,
		showArchiveList,
		setShowAlignGoal,
	} = props;
	const { t } = useTranslation();
	const [tabValue, setTabValue] = useState<Number>(0);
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
	const handleTabChange = (event: any, newValue: Number) => {
        setTabValue(newValue);
    };
	const scrollListHeader = (e: any) => {
		let listobjelement = document.getElementById('secondary-tab');
		let listtopPos = listobjelement?.offsetTop;
		listtopPos = listtopPos ? listtopPos - 148 : 0;
		if (window.pageYOffset > listtopPos) {
			listobjelement?.classList.add('sticky-list-head');
		} else {
			listobjelement?.classList.remove('sticky-list-head');
		}
	};
	useEffect(() => {
		window.addEventListener('scroll', scrollListHeader);
	});
	return (
		<Fragment>
			<Box
				className='content-header content-header-primary'
				display='flex'
				alignItems='center'
				justifyContent='space-between'
				id=''
			>			
					<Box className='content-header-wrap'>					
						<Box className='content-header-left'>
							{!currentUser && (
								<Fragment>
										<Typography variant='h3' className='page-title'>
											{t('alignmentMap')}
										</Typography>
										<AlignmentMapTabs tabValue={tabValue} handleTabChange={handleTabChange}/>
								</Fragment>
							)}
						</Box>
						<Box className={`content-header-right`}>
							{listOkrResult && listOkrResult.isLocked && !currentUser && (
								<Button
									disabled={currentUser ? true : false}
									className='download-btn lockPurple'
									onClick={() => sendUnlockRequest()}
								>
									<LockIcon />
								</Button>
							)}
							{!isLocked && !currentUser && isCurrentCycle() && (
								<PersonalFeedbackMenu {...props} loggedInUser={!currentUser} userDetail={userDetail} />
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
						
						
					</Box>
			
			</Box>
			<Box className='alignment-tab-panel'>
                <AlignmentMapTabPanel value={tabValue} index={0}>
				         <AlignmentMapSecondaryTabs {...props} tabValue={tabValue} handleTabChange={handleTabChange}>
						 </AlignmentMapSecondaryTabs>
						 asdas
				</AlignmentMapTabPanel>
                <AlignmentMapTabPanel value={tabValue} index={1}>
				<AlignmentMapSecondaryTabs {...props} tabValue={tabValue} handleTabChange={handleTabChange}>
						 </AlignmentMapSecondaryTabs>
                    Test 2
                </AlignmentMapTabPanel>
            </Box>
		</Fragment>
	);
};
