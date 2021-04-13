import React, { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import {
	Button,
	MenuList,
	MenuItem,
	ListItemIcon,
	Popper,
	Grow,
	Paper,
	ClickAwayListener,
	ListItemText,
} from '@material-ui/core';
import {
	GiveFeedbackIcon,
	AskFeedbackIcon,
	RequestOneOnOneIcon,
	OkrIcon,
} from '../../../config/svg/PersonalFeedbackSvg';
import { getLocalStorageItem, removeLocalStorageItem } from '../../../services/StorageService';
import { DownFilledArrow } from '../../../config/svg/ArrowSvg';
import PersonalFeedbackDrawer from '../../PersonalFeedback/PersonalFeedbackDrawer';
import AlertDialog from '../../Common/Dialog';
import { HOME } from '../../../config/app-url';

export const PersonalFeedbackAction: React.FC<any> = (props) => {
	const {
		loggedInUser,
		feedbackRedirection,
		showPersonalFeedback,
		resetPFData,
		setFeedbackData,
		resetOkr,
		updateRoute,
	} = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const currentUser = getLocalStorageItem('currentUser')
		? JSON.parse(getLocalStorageItem('currentUser') || '{}')
		: null;
	const [anchorEl, setAnchorEl] = useState(null);
	const [modalOpen, setModalOpen] = useState(false);
	const open = Boolean(anchorEl);
	const [drawer, setDrawer] = useState({
		viewPersonalFeedback: false,
		askPersonalFeedback: false,
		givePersonalFeedback: false,
		requestOneOnOne: false,
	});
	const handlePopoverOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
	};
	const handlePopoverClose = () => {
		setAnchorEl(null);
	};
	const openDrawer = (e: any, type: any) => {
		handlePopoverClose();

		switch (type) {
			case 'viewPersonalFeedback':
				setDrawer({
					viewPersonalFeedback: true,
					askPersonalFeedback: false,
					givePersonalFeedback: false,
					requestOneOnOne: false,
				});
				break;
			case 'askPersonalFeedback':
				setDrawer({
					viewPersonalFeedback: false,
					askPersonalFeedback: true,
					givePersonalFeedback: false,
					requestOneOnOne: false,
				});
				break;
			case 'givePersonalFeedback':
				setDrawer({
					viewPersonalFeedback: false,
					askPersonalFeedback: false,
					givePersonalFeedback: true,
					requestOneOnOne: false,
				});
				break;
			case 'requestOneOnOne':
				setDrawer({
					viewPersonalFeedback: false,
					askPersonalFeedback: false,
					givePersonalFeedback: false,
					requestOneOnOne: true,
				});
				Boolean(currentUser) && currentUser.employeeId && setModalOpen(true);
				break;
			default:
				setDrawer({
					viewPersonalFeedback: false,
					askPersonalFeedback: false,
					givePersonalFeedback: false,
					requestOneOnOne: false,
				});
				resetPersonalFeedbackData();
				break;
		}
	};
	/** request 1:1 api calling */
	const handleCloseModal = (e: any, type: any) => {
		e.preventDefault();
		e.stopPropagation();
		const { userDetail } = props;
		if (type === 1) {
			const data = {
				requestType: 4,
				requestedTo: [Boolean(currentUser) && currentUser.employeeId],
				requestedFrom: userDetail.employeeId,
				onetoOneRemark: t('thankyouFeedback'),
			};
			setModalOpen(false);
			props
				.requestOneToOnePersonalFeedback(data)
				.then((response: any) => {
					if (Boolean(response) && response.data && response.data.status === 200) {
						enqueueSnackbar(t('requestRaisedSuccessfully'), {
							variant: 'success',
							autoHideDuration: 3000,
						});
					} else {
						const responseAPI = Boolean(response) && response.data && response.data.messageList;
						const keys: any = Boolean(responseAPI) && Object.keys(responseAPI);
						const messages = Boolean(keys) && keys.length && keys.map((item: any) => responseAPI[item]);
						enqueueSnackbar(messages, {
							variant: 'error',
							autoHideDuration: 3000,
						});
					}
				})
				.catch((error: any) => {
					enqueueSnackbar(t('errorRaisingRequest'), {
						variant: 'error',
						autoHideDuration: 3000,
					});
				});
		}
		setModalOpen(false);
		resetPersonalFeedbackData();
	};
	const resetPersonalFeedbackData = () => {
		Boolean(showPersonalFeedback) && resetPFData();
	};
	/** update current route */
	const updateCurrentRoute = (e: any, route: any) => {
		resetOkr();
		removeLocalStorageItem('currentUser');
		e.preventDefault();
		updateRoute(route);
		props.history.push(route);
	};
	return (
		<Fragment>
			{!feedbackRedirection && (
				<Fragment>
					<Button onClick={handlePopoverOpen} className='people-feedback-btn'>
						{t('more')}
						<DownFilledArrow />
					</Button>

					<Popper
						className='popper-menu-list people-feedback-menu'
						open={open}
						anchorEl={anchorEl}
						transition
						placement='bottom-end'
					>
						{({ TransitionProps }) => (
							<Grow {...TransitionProps}>
								<Paper>
									<ClickAwayListener onClickAway={handlePopoverClose}>
										<MenuList>
											<MenuItem onClick={(e) => openDrawer(e, 'askPersonalFeedback')}>
												<ListItemIcon>
													<AskFeedbackIcon />
												</ListItemIcon>
												<ListItemText primary={t('askFeedbackPF')} />
											</MenuItem>
											<MenuItem onClick={(e) => openDrawer(e, 'givePersonalFeedback')}>
												<ListItemIcon>
													<GiveFeedbackIcon />
												</ListItemIcon>
												<ListItemText primary={t('giveFeedbackPF')} />
											</MenuItem>
											<MenuItem onClick={(e) => openDrawer(e, 'requestOneOnOne')}>
												<ListItemIcon>
													<RequestOneOnOneIcon />
												</ListItemIcon>
												<ListItemText primary={t('1to1FeedbackPF')} />
											</MenuItem>
											{/*<MenuItem onClick={(e: any) => updateCurrentRoute(e, HOME)}>
												<ListItemIcon>
													<OkrIcon />
												</ListItemIcon>
												<ListItemText primary={t('goals')} />
						                     </MenuItem>*/}
										</MenuList>
									</ClickAwayListener>
								</Paper>
							</Grow>
						)}
					</Popper>
				</Fragment>
			)}
			{drawer.viewPersonalFeedback && (
				<PersonalFeedbackDrawer
					{...props}
					type={'viewPersonalFeedback'}
					openDrawer={openDrawer}
					setDrawer={setDrawer}
					open={drawer.viewPersonalFeedback}
					feedbackData={props.feedbackData}
					showPersonalFeedback={showPersonalFeedback}
					setFeedbackData={setFeedbackData}
				/>
			)}
			{drawer.askPersonalFeedback && (
				<PersonalFeedbackDrawer
					{...props}
					type={'askPersonalFeedback'}
					openDrawer={openDrawer}
					setDrawer={setDrawer}
					open={drawer.askPersonalFeedback}
					loggedInUser={loggedInUser}
					currentUser={currentUser}
					showPersonalFeedback={showPersonalFeedback}
					setFeedbackData={setFeedbackData}
				/>
			)}
			{drawer.givePersonalFeedback && (
				<PersonalFeedbackDrawer
					{...props}
					type={'givePersonalFeedback'}
					openDrawer={openDrawer}
					setDrawer={setDrawer}
					open={drawer.givePersonalFeedback}
					currentUser={currentUser}
					feedbackData={props.feedbackData}
					showPersonalFeedback={showPersonalFeedback}
					setFeedbackData={setFeedbackData}
				/>
			)}
			{drawer.requestOneOnOne && !Boolean(currentUser) && (
				<PersonalFeedbackDrawer
					{...props}
					type={'requestOneOnOne'}
					openDrawer={openDrawer}
					setDrawer={setDrawer}
					open={drawer.requestOneOnOne}
					currentUser={currentUser}
					showPersonalFeedback={showPersonalFeedback}
					setFeedbackData={setFeedbackData}
				/>
			)}
			{Boolean(currentUser) && currentUser.employeeId && drawer.requestOneOnOne && modalOpen && (
				<AlertDialog
					module='oneToOne'
					message={t('requestOnToOneMsg')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};
