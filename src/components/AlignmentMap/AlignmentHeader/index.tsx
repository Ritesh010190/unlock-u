import React, { useRef, useState, Fragment, useEffect } from 'react';
import { Box, Button, Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { getLocalStorageItem } from '../../../services/StorageService';
import './style.scss';
import { useTranslation } from 'react-i18next';
import { AlignmentMapTabPanel, AlignmentMapTabs } from './AlignmentMapTabs';
import { AlignmentMapSecondaryTabs } from './AlignmentMapSecondaryTabs';
import { AlignmentListing } from '../AlignmentListing';
import AlignmentImage from '../../../images/alignment-bg.svg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import RelaxedMap from '../RelaxedMap';
import CompactObjectveCard from '../AlignmentListing/CompactObjectiveCard';
import CompactStandaloneCard from '../AlignmentListing/CompactStandaloneCard';
import PeopleRelaxedCard from '../AlignmentListing/PeopleRelaxedCard';
import PeopleCompactCard from '../AlignmentListing/PeopleCompactCard';
import PeopleRootNode from '../AlignmentListing/PeopleRootNode';

export const AlignmentHeader: React.FC<any> = (props) => {
	const { enqueueSnackbar } = useSnackbar();
	const { showAddGoalForm, listOkrResult, year, currentCycleId, scrollTo, isLocked, setShowAlignGoal } = props;
	const { t } = useTranslation();
	const [tabValue, setTabValue] = useState<Number>(0);
	const [tabFilter, setTabFilter] = useState<String>('relaxed');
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
								<AlignmentMapTabs tabValue={tabValue} handleTabChange={handleTabChange} />
							</Fragment>
						)}
					</Box>
					<Box className={`content-header-right`}></Box>
				</Box>
			</Box>

			<Box className='alignment-tab-panel'>
				<AlignmentMapTabPanel value={tabValue} index={0}>
					<AlignmentMapSecondaryTabs
						{...props}
						tabValue={tabValue}
						handleTabChange={handleTabChange}
						setTabFilter={setTabFilter}
						tabFilter={tabFilter}
					/>
					<PeopleRelaxedCard {...props} isOnHoverTrue={false} />
					<RelaxedMap {...props} tabValue={tabValue} tabFilter={tabFilter} />
					{/* <AlignmentListing {...props} tabValue={tabValue} tabFilter={tabFilter} /> */}
				</AlignmentMapTabPanel>
				{/*<AlignmentMapTabPanel value={tabValue} index={1}>
					<Box className='welcome-content'>
						<Box textAlign='center'>
							<AnimatedIcon
								className=''
								width='519'
								type='image/svg+xml'
								alt='WelcomeImage'
								imagePath={AlignmentImage}
							/>
							<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
							<Typography>{t('myGoalNoDataMsg2')}</Typography>
						</Box>
					</Box>
						</AlignmentMapTabPanel>*/}
			</Box>
		</Fragment>
	);
};
