import React, { Children, Fragment, useEffect, useRef, useState } from 'react';
import { NativeCheckbox as Checkbox } from '../utils/NativeMui';
import { getUserName, getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import _ from 'lodash';
import { OKRDrawer } from '../common/GoalsDrawer';
import GlobalSearch from '../../Common/GlobalSearch';
import { useSnackbar } from 'notistack';
import noColleaguesImg from '../../../images/search-no-colleagues.svg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import AlertDialog from '../common/GoalsDialog';
import '../../../styles/pages/drawer/assignContributorPanel.scss';
import { BorderCheckboxIcon, CheckedIcon } from '../../../config/svg/formElementIcons';
import { getLocalStorageItem } from '../../../services/StorageService';
import { NumbersIcon, PercentageIcon } from '../../../config/svg/MyGoalSvg';

export const IndividualKrMembersList: React.FC<any> = (props) => {
	const {
		open,
		teamsLoading,
		t,
		completeOrgData,
		handleNext,
		handleCancel,
		setSelectedTeamIds,
		selectedTeamIds,
		setCompleteOrgData,
		keyAttribute,
		keyData,
		userAligned,
		setCallOut,
		setAnchorElCallouts,
		initialCallout,
		calloutsData,
		krMsg,
		updateGroupTargetValue,
		defaultIsGroupTargetValue,
		targetValue,
		krStartValue = 0,
	} = props;
	const { enqueueSnackbar } = useSnackbar();

	useEffect(() => {
		if (selectedTeamIds !== undefined && completeOrgData && completeOrgData.length > 0) {
			setSelectedTeamIds(selectedTeamIds);
		}
	}, [selectedTeamIds]);

	const childSelected = (item: any, e: any) => {
		let isChecked: boolean = e.target.checked;
		let selectedList: any[] = Object.assign([], selectedTeamIds);
		const index = selectedList.indexOf(item.id);
		if (isChecked === true && index === -1) {
			selectedList.push(item.id);
		} else if (isChecked === false) {
			if (index !== -1) {
				selectedList.splice(index, 1);
			}
		}
		setSelectedTeamIds(selectedList);
	};

	const prepareTreeChild = (childData: any) => {
		const contribObj =
			keyAttribute?.contributors && keyAttribute?.contributors?.length
				? keyAttribute?.contributors?.filter((item: any) => item.employeeId === childData.employeeId)
				: [];
		return {
			id: childData.employeeId,
			employeeId: childData.employeeId,
			fullName: childData.firstName + ' ' + childData.lastName,
			firstName: childData.firstName,
			lastName: childData.lastName,
			emailId: childData.emailId,
			teamCount: childData.teamCount,
			membersCount: childData.membersCount,
			secondaryText: childData.designation,
			imagePath: childData.imagePath,
			backGroundColorCode: childData.backGroundColorCode,
			colorCode: childData.colorCode,
			canHaveForm: true,
			isParent: false,
			parentID: childData.organisationId,
			teamId: childData.organisationId,
			startDate: keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate,
			dueDate: keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate,
			teamName: childData.organisationName,
			teambackGroundColorCode: childData.backGroundColorCode,
			teamcolorCode: childData.colorCode,
			startValue: 0,
			targetValue: 0,
			isAddedNew: true,
			krAssignerMessage: krMsg,
			isActive: 1,
			goalId: contribObj && contribObj[0] ? contribObj[0].goalId : 0,
		};
	};

	const userSelected = async (selectedUser: any) => {
		let user = selectedUser[0];
		let childExists: boolean = false;
		completeOrgData.forEach((element: any) => {
			if (element.id === user.employeeId) {
				childExists = true;
				user = element;
				user.isAddedNew = true;
				user.isActive = true;
			}
		});
		if (childExists === false) {
			let isAligned = await userAligned(user);
			if (isAligned === false) {
				user = prepareTreeChild(user);
				let fullList = Object.assign([], completeOrgData);
				fullList.push(user);
				setCompleteOrgData(fullList);
				childSelected(user, { target: { checked: true } });
			}
		} else if (selectedTeamIds.indexOf(user.employeeId) > 0) {
			enqueueSnackbar(`${user.firstName + ' ' + user.lastName} ${t('alreadyAlign')}`, {
				variant: 'info',
				autoHideDuration: 3000,
			});
		} else {
			let isAligned = await userAligned(user);
			if (isAligned === false) {
				childSelected(user, { target: { checked: true } });
			}
		}
		setTimeout(function () {
			let element = document.getElementById('custom-scroll-id-' + user.id);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
			}
		}, 100);
	};
	const [subModalProps, setSubModalProps] = useState<any>(null);
	const [defaultCompleteOrgData, setDefaultCompleteOrgData] = useState([]);
	//callouts
	const letsAssignContributorTitle: any = useRef();
	useEffect(() => {
		props.updateCalloutPanel && props.updateCalloutPanel('');
		setTimeout(() => {
			props.updateCalloutPanel('memberListDrawer');
		}, 500);
		setDefaultCompleteOrgData(completeOrgData);

		return () => {
			props.updateCalloutPanel && props.updateCalloutPanel('');
		};
	}, []);

	useEffect(() => {
		if (
			open &&
			props.activeOnboardingPanel === 'memberListDrawer' &&
			getLocalStorageItem('memberListDrawercalloutDone') === null &&
			getLocalStorageItem('showCallouts')
		) {
			setTimeout(() => {
				setAnchorElCallouts && setAnchorElCallouts(letsAssignContributorTitle.current);
				setCallOut && setCallOut(calloutsData[11]);
			}, 800);
		} else {
			setAnchorElCallouts && setAnchorElCallouts(null);
			setCallOut && setCallOut(initialCallout);
		}
	}, [props.activeOnboardingPanel, open]);

	const checkCloseForUnsavedData = (e: any) => {
		if (_.isEqual(defaultCompleteOrgData, completeOrgData)) {
			handleCancel(e);
			updateGroupTargetValue && updateGroupTargetValue(defaultIsGroupTargetValue);
			props.updateCalloutPanel && props.updateCalloutPanel('');
			setTimeout(() => {
				props.updateCalloutPanel && props.updateCalloutPanel('krDrawer');
			}, 500);
		} else {
			setSubModalProps(true);
		}
	};
	const handleCloseSubModal = (event: any, type: number) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 1) {
			setAnchorElCallouts && setAnchorElCallouts(null);
			setCallOut && setCallOut(initialCallout);
			handleCancel(event);
			props.updateCalloutPanel && props.updateCalloutPanel('');
			updateGroupTargetValue && updateGroupTargetValue(defaultIsGroupTargetValue);
			setTimeout(() => {
				props.updateCalloutPanel && props.updateCalloutPanel('krDrawer');
			}, 500);
		}
		setSubModalProps(false);
	};
	const getCurrencyIconSpan = () => {
		let icon: any = '';
		if (props.selectedMetricDetail.selectedMetric.name === 'Percentage') {
			icon = <PercentageIcon />;
		} else if (props.selectedMetricDetail.selectedMetric.name === 'Numbers') {
			icon = <NumbersIcon />;
		} else {
			icon = props.getCurrencyIcon(
				props.selectedMetricDetail.selectedCurrencyDetail?.name
					? props.selectedMetricDetail.selectedCurrencyDetail.name
					: 'Dollar'
			);
		}
		return <span className='currency-span'>{icon}</span>;
	};

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('letsAssignContributor')}
				headerPostFix={
					targetValue === 0 ? '' : { value: targetValue, icon: getCurrencyIconSpan(), krStartValue: krStartValue }
				}
				children={
					<div className='drawer-inner-content'>
						<div className='drawer-content-subpanel assign-contributor-panel-wrap'>
							<div className='assign-contributor-panel'>
								<div className='drawer-search-field' ref={letsAssignContributorTitle}>
									<GlobalSearch
										{...props}
										module={'myGoal'}
										onSelectedUser={userSelected}
										fetchCycleUsers={true}
										placeHolderText={t('searchColleague')}
										defaultFocus={true}
										customClass={'user-quick-search-type2'}
										customId={'indv-member-src'}
									/>
								</div>

								{completeOrgData != null && completeOrgData.length > 0 ? (
									<Fragment>
										<div className='teams-nested-list'>
											<div className='assigned-team-list'>
												{completeOrgData != null && completeOrgData.length > 0 ? (
													completeOrgData.map((child: any) => (
														<div
															id={`custom-scroll-id-${child.id}`}
															className={`${
																child.isKrOwner || child.isAlreadyAligned === true ? 'already-aligned-child' : ''
															}`}
														>
															<span className='list-item-icon'>
																<Checkbox
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	inputProps={{ 'aria-label': 'uncontrolled-checkbox' }}
																	checked={selectedTeamIds.indexOf(child.id) !== -1}
																	onChange={(e) => {
																		childSelected(child, e);
																	}}
																	disabled={child.isKrOwner || child.isAlreadyAligned === true ? true : false}
																/>
															</span>
															<span>
																<UserInfo {...props} userInfo={child} chartProps={props} />
															</span>
														</div>
													))
												) : (
													<></>
												)}
											</div>
										</div>
									</Fragment>
								) : teamsLoading ? (
									<div className='teams-loader'>
										<span>{t('loading')}</span>
									</div>
								) : (
									<div className='user-no-record text-center'>
										<h4>{t('searchAddColleague')}</h4>
										<h6 className='no-sentence-case'>{t('searchAddMultiColleague')}</h6>
										<AnimatedIcon
											className=''
											width='250'
											type='image/svg+xml'
											alt='No Colleagues'
											imagePath={noColleaguesImg}
										/>
									</div>
								)}
							</div>
						</div>
					</div>
				}
				moreButton={false}
				handleDrawerClose={(e: any) => {
					checkCloseForUnsavedData(e);
				}}
				handleSaveClick={(event: any) => {
					if (completeOrgData && completeOrgData.length > 0) {
						handleNext(1);
					}
				}}
				handleCancelClick={(e: any) => {
					checkCloseForUnsavedData(e);
				}}
				hideDefaultButton={false}
				nextButtonTooltip={
					!(completeOrgData && completeOrgData.length > 0 && selectedTeamIds.length > 0) && t('disabledNextButton')
				}
				isSaveButtonDisabled={!(completeOrgData && completeOrgData.length > 0 && selectedTeamIds.length > 0)}
				saveButtonText={'Next'}
				showBackButton={false}
				drawerClassName={'main-drawer-panel main-drawer-subpanel'}
				hideCloseIcon={true}
				activeOnboardingPanel={props.activeOnboardingPanel}
				isAnyDrawerOpened={props.isAnyDrawerOpened}
				appDrawerInfo={props.appDrawerInfo}
			/>
			{subModalProps && (
				<AlertDialog
					module='myGoal'
					message={t('unSavedItemAlert')}
					handleCloseModal={handleCloseSubModal}
					modalOpen={subModalProps}
				/>
			)}
		</Fragment>
	);
};

export const UserInfo = (props: any) => {
	const { t } = props;
	let kr = props.userInfo;
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');

	return (
		<div className='user-info '>
			<div className='user-img' id={`kr-user-img-${kr.employeeId}`}>
				{kr && kr.imagePath ? (
					<img alt={`${kr.fullname}`} src={kr.imagePath} className='w-full h-full rounded-full object-cover' />
				) : (
					<span
						className='inline-flex items-center justify-center w-full h-full rounded-full text-xs font-medium'
						style={{
							backgroundColor: getRandomBackgroundColor(kr.backGroundColorCode),
							color: getRandomColor(kr.colorCode),
						}}
					>
						{getUserName({
							firstName: '',
							lastName: '',
							fullName: kr.fullName,
						})}
					</span>
				)}
			</div>
			<div className='user-info-details'>
				<span className={`contributor-name`}>
					<div className='contributor-my-self'>
						<h4 id={`kr-user-name-${kr.employeeId}`}>{kr.fullName}</h4>
						{kr.isKrOwner && (
							<div className='owner-tag'>
								<span className='owner-chip'>{t('mySelfTab')}</span>
							</div>
						)}
					</div>
					{/* {kr.isParent && (
						<span
							style={{
								backgroundColor: getRandomBackgroundColor(kr.parentTeamBackGroundColorCode),
								color: getRandomColor(kr.parentTeamColorCode),
							}}
							id={`user-desg-${kr.employeeId}`}
						>
							{kr.secondaryText}
						</span>
						<span>{kr.emailId}</span>
					)}
					 */}
				</span>
				{kr.isParent ? (
					<span id={`kr-user-member-${kr.employeeId}`}>
						{kr.teamCount !== undefined ? <span className='secondary-text-span'>{kr.teamCount} Teams</span> : ''}
						{kr.membersCount !== undefined && kr.teamCount !== undefined ? (
							<span className='secondary-text-span'> | </span>
						) : (
							''
						)}
						{kr.membersCount !== undefined && kr.membersCount !== 0 ? (
							<span className='secondary-text-span'>{kr.membersCount} Members</span>
						) : (
							<span className='secondary-text-span'>No Member</span>
						)}
					</span>
				) : // <span id={`kr-user-sec-${kr.employeeId}`}>
				// 	{kr.secondaryText ? <span className='secondary-text-span'>{kr.secondaryText}</span> : ''}
				// </span>
				kr.isKrOwner ? (
					<span>{userDetail.emailId}</span>
				) : (
					<span>{kr.emailId}</span>
				)}
			</div>
		</div>
	);
};
