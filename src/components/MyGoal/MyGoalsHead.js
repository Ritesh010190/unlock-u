import React, { Fragment, useRef, useState, useEffect } from 'react';
import {
	Button,
	Typography,
	ListItemAvatar,
	ListItemText,
	ListItem,
	List,
	Popper,
	Paper,
	Grow,
	ClickAwayListener,
} from '@material-ui/core';
import { AlignObjectiveIcon, SetGoalIcon, ImportFromObjectiveIcon } from '../../config/svg/MyGoalSvg';
import { AddIconSvg, LockIcon } from '../../config/svg/CommonSvg';
import { AddObjective } from './AddObjective';
import { setLocalStorageItem, getLocalStorageItem } from '../../services/StorageService';
import CommonAlign from './CommonAlign';
import SearchView from './SearchView';
import MainHeaderView from './MainHeaderView';
import { isModulePermission, isCurrentCycle } from '../../config/utils';
import AlignmentHead from '../AlignmentMap_Old/AlignmentHead';
import { getQuarterStartEnd } from '../../config/utils';
import OkrDownload from './OkrDownload';
import { IS_VISIBLE } from '../../config/constant';
import { useTranslation } from 'react-i18next';
import PersonalFeedbackMenu from '../PersonalFeedback';
import { HOME } from '../../config/app-url';

const OkrItemLists = (props) => {
	const { t } = useTranslation();
	return (
		<ClickAwayListener onClickAway={() => props.closePopup()}>
			<List>
				{isModulePermission(1, 'MyGoal', 'Align To Goal') && (
					<ListItem className='align-to-colleague' onClick={(e) => props.openDrawer(e, 'alignObjective')}>
						<ListItemAvatar>
							<AlignObjectiveIcon />
						</ListItemAvatar>
						<ListItemText primary={t('contributeToColleague')} />
					</ListItem>
				)}
				{isModulePermission(1, 'MyGoal', 'Create Goal') && (
					<ListItem className='set-new-goal' onClick={(e) => props.openDrawer(e, 'createObjective')}>
						<ListItemAvatar>
							<SetGoalIcon />
						</ListItemAvatar>
						<ListItemText primary={t('createGoalLabel')} />
					</ListItem>
				)}
				{isModulePermission(1, 'MyGoal', 'Import Previous Goal') && IS_VISIBLE && (
					<ListItem onClick={(e) => props.openDrawer(e, 'importObjective')}>
						<ListItemAvatar>
							<ImportFromObjectiveIcon />
						</ListItemAvatar>
						<ListItemText primary={t('importGoalLabel')} />
					</ListItem>
				)}
			</List>
		</ClickAwayListener>
	);
};

export default function MyGoalHead(props) {
	const anchorRef = useRef(null);
	const {
		alignmentMap,
		listOkrResult,
		listOkrSuccess,
		openKeyResult,
		sendUnlockRequest,
		isDashboard,
		userDetail,
	} = props; //.listOkrResult.okrRequests && props.listOkrResult.okrRequests.length > 0
	const [anchorEl, setAnchorEl] = useState(null);
	const [drawer, setDrawer] = useState({
		alignObjective: false,
		createObjective: false,
		importObjective: false,
	});

	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;

	useEffect(() => {
		if (openKeyResult.open) {
			setDrawer({ ...drawer, createObjective: true });
		}
		//eslint-disable-next-line react-hooks/exhaustive-deps
	}, [openKeyResult]);

	const open = Boolean(anchorEl);
	const id = open ? 'transitions-popper' : undefined;

	const handleToggle = (event) => {
		if (getLocalStorageItem('year') !== getLocalStorageItem('currentYear')) {
			window.location.reload();
			setAnchorEl(null);
		} else {
			setAnchorEl(anchorEl ? null : event.currentTarget);
		}
	};

	const closePopup = () => {
		setAnchorEl(null);
	};

	const getClass = () => {
		if (listOkrResult && listOkrResult.myGoalOkrResponses && listOkrResult.myGoalOkrResponses.length > 0) {
			return 'global-header';
		} else if (listOkrSuccess === 'success') {
			return 'no-data-header';
		}
		return '';
	};

	const openDrawer = (e, type) => {
		if (props.alignmentMap) {
			props.setTransitionDuration(0);
		}
		closePopup();
		props.updateStatus();

		let maxGoalObjectiveId = 0;
		if (listOkrResult.myGoalOkrResponses) {
			maxGoalObjectiveId = Math.max(...listOkrResult.myGoalOkrResponses.map((o) => o.goalObjectiveId), 0);
		}

		setLocalStorageItem('maxGoalObjectiveId', maxGoalObjectiveId);

		if (type === 'alignObjective') {
			setDrawer({
				alignObjective: true,
				createObjective: false,
				importObjective: false,
			});
		} else if (type === 'createObjective') {
			props.openAddKeyResult(e, false, '', 'addObjective');

			setDrawer({
				alignObjective: false,
				createObjective: true,
				importObjective: false,
			});
		} else if (type === 'importObjective') {
			setDrawer({
				alignObjective: false,
				createObjective: false,
				importObjective: true,
			});
		}
	};

	const handleDrawerClose = (e, status) => {
		if (props.alignmentMap) {
			props.setTransitionDuration(750);
		}
		props.openAddKeyResult(e, false, '', '');

		if (status === 'success') {
			props.fetchOkr();
			props.updateStatus();
		}
		setDrawer({
			alignObjective: false,
			createObjective: false,
			importObjective: false,
		});
	};
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	const [scrolled, setScrolled] = useState(false);

	const handleScroll = () => {
		const offset = window.scrollY;
		if (offset > 0) {
			setScrolled(true);
		} else {
			setScrolled(false);
		}
	};
	useEffect(() => {
		window.addEventListener('scroll', handleScroll);
	});

	let x = ['navbar'];
	if (scrolled) {
		if (props.currentRoute !== getLocalStorageItem('currentRoute')) {
			window.location.href = getLocalStorageItem('currentRoute') ? getLocalStorageItem('currentRoute') : HOME;
		}
		x.push('scrolled');
	}
	return (
		<div className={x.join(' ')}>
			{listOkrSuccess === 'success' && (
				<div className={getClass()}>
					{listOkrResult &&
					listOkrResult.myGoalOkrResponses &&
					listOkrResult.myGoalOkrResponses.length > 0 &&
					!currentUser &&
					!isDashboard &&
					!alignmentMap ? (
						<MainHeaderView
							{...props}
							isDashboard={isDashboard}
							currentUser={currentUser}
							listOkrResult={listOkrResult}
							clearAllFilter={props.clearAllFilter}
							uncheckFilterCondition={props.uncheckFilterCondition}
							filterCondition={props.filterCondition}
							filterList={props.filterList}
						/>
					) : alignmentMap ? (
						<Fragment>
							<AlignmentHead alignResult={listOkrResult} {...props} currentUser={currentUser} />
						</Fragment>
					) : (
						listOkrResult && <SearchView {...props} currentUser={currentUser} listOkrResult={listOkrResult} />
					)}

					{isDashboard && !currentUser && (
						<div className='global-head-info'>
							<Typography variant='h2' className=''>
								Hi, {userDetail.firstName}
							</Typography>
							<Typography>
								{listOkrResult && listOkrResult.welcomeMessage ? listOkrResult.welcomeMessage : ''}
								{/**t('haveaNiceDay') <br /> t('timeToAchieve')**/}
							</Typography>
						</div>
					)}

					<div className='global-head-action'>
						{listOkrResult &&
							!alignmentMap &&
							listOkrResult.myGoalOkrResponses &&
							listOkrResult.myGoalOkrResponses.length > 0 &&
							!currentUser && (
								<OkrDownload
									{...props}
									cycleId={cycleId}
									currentYear={selectedYear}
									isDashboard={isDashboard}
									userDetail={userDetail}
								/>
							)}
						{!alignmentMap && <PersonalFeedbackMenu {...props} loggedInUser={!currentUser} />}
						{listOkrResult && listOkrResult.isLocked && (
							<Button
								disabled={currentUser ? true : false}
								className='download-btn lockPurple'
								onClick={() => sendUnlockRequest()}
							>
								<LockIcon />
							</Button>
						)}
						{listOkrResult && !listOkrResult.isLocked && !currentUser && isCurrentCycle() && (
							<Button
								aria-describedby={id}
								className={open ? 'add-btn active' : 'add-btn'}
								color='primary'
								ref={anchorRef}
								onClick={handleToggle}
							>
								<AddIconSvg />
							</Button>
						)}
						<Popper
							className='my-goal-actions'
							id={id}
							open={open}
							anchorEl={anchorEl}
							placement={'bottom-end'}
							transition
						>
							{({ TransitionProps }) => (
								<Grow {...TransitionProps}>
									<Paper>
										<OkrItemLists openDrawer={openDrawer} closePopup={closePopup} />
									</Paper>
								</Grow>
							)}
						</Popper>
					</div>
				</div>
			)}

			{drawer.alignObjective && (
				<CommonAlign
					fetchOkr={props.fetchOkr}
					openDrawer={openDrawer}
					handleDrawerClose={handleDrawerClose}
					open={drawer.alignObjective}
					{...props}
					isAlign={true}
				/>
			)}
			{drawer.createObjective && (
				<AddObjective
					fetchOkr={props.fetchOkr}
					handleDrawerClose={handleDrawerClose}
					addKey={openKeyResult}
					openDrawer={openDrawer}
					objective={openKeyResult.objective}
					open={drawer.createObjective}
					{...props}
				/>
			)}

			{drawer.importObjective && (
				<CommonAlign
					fetchOkr={props.fetchOkr}
					openDrawer={openDrawer}
					handleDrawerClose={handleDrawerClose}
					open={drawer.importObjective}
					isAlign={false}
					{...props}
				/>
			)}
		</div>
	);
}
