import { Box, Chip, IconButton, Tooltip, Typography } from '@material-ui/core';
import React, { useState, useEffect, Fragment } from 'react';
import '../../../styles/alignmentMap.scss';
import { IndividualSmallIcon, InfoIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import { Enums } from '../../../config/enums';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { getMonthDate, getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { OkrProgressBar } from '../../OkrAction/OkrProgressBar';
import { ListTooltip } from '../../OkrAction/ListTooltip';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { getLocalStorageItem } from '../../../services/StorageService';

const year = getLocalStorageItem('currentYear') || null;
const selectedYear = getLocalStorageItem('year') || year;
const cycleId = getLocalStorageItem('cycleId') || 0;

const StandaloneCard: React.FC<any> = (props: any) => {
	const { t, data, currentUser, setOpenDrawer, setModalProps, handleDeleteOkr, listOkrResult, isLocked } = props;
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const okr = data.data;

	const [goalsAttribute, setGoalsAttribute] = useState<any>({});
	const [openObjectAttribute, setOpenObjectAttribute] = useState(false);
	const [dataUpdated, setdataUpdated] = useState<any>({});

	const handleAcceptDeclineClick = async (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		const krDetail = await props.getKrDetail(okr.objectiveId);
		if (krDetail.status === 200) {
			if (krDetail.data.entity.krStatusId === Enums.KR_STATUS_PENDING) {
				setOpenDrawer({
					open: true,
					okr: krDetail.data.entity,
					kr: {},
					type: type,
					KRType: 'Standalone',
				});
			} else {
				setModalProps({
					open: true,
					type: 'AcceptKR',
					message: t('actionAlreadyTaken'),
					module: 'user',
					isCancel: true,
				});
			}
		}
	};

	const openSettingsDrawer = async (okrObj: any) => {
		let okrs = JSON.parse(JSON.stringify(listOkrResult));
		if (okrs && okrs.myGoalOkrResponses && okrs.myGoalOkrResponses.length) {
			let currentORK = okrs.myGoalOkrResponses.filter((item: any) => item.goalObjectiveId === okrObj.objectiveId);
			let getKR = currentORK[0].myGoalsDetails;

			currentORK[0] = {
				...currentORK[0],
				myGoalsDetails: currentORK[0].myGoalsDetails.map((i: any) => ({
					...i,
					contributors: i.contributors.filter(
						(item: any) => !item.isSource && item.employeeId !== userDetail.employeeId
					),
				})),
			};

			let obj = {
				kr: getKR,
				okr: currentORK[0],
				actionType: 'editGoal',
				goalDetail: {},
				showAttributeDrawer: true,
			};

			setGoalsAttribute(currentORK[0]);
			setOpenObjectAttribute(true);
			setdataUpdated(obj);
		}
	};

	return (
		<React.Fragment>
			<Box className='alignment-card orphan-card '>
				<Box className='objective-section wrapper-grey'>
					<Box className='alignment-card-top'>
						<Box className='cardHeader'>
							{/* {okr?.isContributorExist === true && (
								<IconButton className='connect-icon connect-icon-first'>
									<IndividualSmallIcon />
								</IconButton>
							)}
							<IconButton className='connect-icon connect-icon-link'>
								<LinkIcon />
							</IconButton> */}
							<Box className='cardHeader-col1'>
								<Box className='cardFlag'>
									<img alt='' src={krFlag} />
								</Box>
								<Box className='okr-after-edit'>
									<ListTooltip
										objName={okr?.name || ''}
										description={okr?.keyNotes || ''}
										alignmentMapDescription={true}
										characterCount={92}
										titleClassName={'cardTitle'}
										diagramInstance={props.diagramInstance}
									/>
								</Box>
							</Box>
							<Box className='cardHeader-col2'>
								<OkrPopperMenu
									{...props}
									poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
									okr={okr}
									type={3}
									t={t}
									handleDeleteOkr={handleDeleteOkr}
									KRType={'Standalone'}
									handleAcceptDeclineClick={handleAcceptDeclineClick}
									alignmentMap={true}
									currentUser={currentUser}
									//poperPlacement={'bottom-start'}
									poperContainer={false}
									diagramInstance={props.diagramInstance}
								/>
							</Box>
						</Box>
						<Box className='card-toggle'>
							<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />
							{okr?.teamName && okr?.teamName.length > 0 ? (
								<Box className='teams-chips'>
									<Chip
										style={{
											backgroundColor: getRandomBackgroundColor(),
											color: getRandomColor(),
										}}
										label={okr.teamName}
										title={okr.teamName}
									/>
								</Box>
							) : (
								<></>
							)}
							{!isLocked &&
								!currentUser &&
								((okr.teamId && okr.owner === userDetail.employeeId && okr.owner === okr.employeeId) ||
									(!okr.teamId && userDetail.employeeId === okr.employeeId)) &&
								okr.okrViewKeyResults &&
								okr.isMyOkr &&
								okr.okrViewKeyResults.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2) && (
									<Box className='okr-field-actions' onClick={() => openSettingsDrawer(okr)}>
										<OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} />
									</Box>
								)}
							{!currentUser && okr?.krStatusId === Enums.KR_STATUS_PENDING && (
								<Box className='action-message-wrap'>
									<Box className='action-message'>
										<InfoIcon />
										<Typography variant='body2'>{t('actionRequired')}</Typography>
									</Box>

									<Box className='orphen-action-btn'>
										<OKRButton
											className='button-accept'
											text={'Accept'}
											handleClick={() => handleAcceptDeclineClick(true, okr, {}, 'accept', 'Standalone')}
										/>
										<OKRButton
											className='button-decline'
											text={'Decline'}
											handleClick={() => handleAcceptDeclineClick(true, okr, {}, 'decline', 'Standalone')}
										/>
									</Box>
								</Box>
							)}
						</Box>
					</Box>
					<Box className='alignedRow'>
						<Box className='usersAligned'>
							<UserAvatarGroup
								{...props}
								loginUserAvatar={okr && okr.okrViewContributors && okr.okrViewContributors[0]}
								contributorDetails={
									okr && okr.okrViewContributors && okr.okrViewContributors.filter((item: any, idx: any) => idx !== 0)
								}
								addButtonClassName='add-btn'
								avatarClassName=''
								isButtonVisible={false}
								handleAddUserClick={() => {}}
								max={3}
								currentUser={currentUser}
								contributorDetailsType={true}
								poperContainer={false}
								contributorClassName={'contributor-details-popover alignmentmap-contributorPopup'}
								diagramInstance={props.diagramInstance}
								alignmentMapTab={true}
							/>
						</Box>

						<Box className='cycleProgress'>
							<Box className='quaterCycle'>
								<Box className='date-settings alignment-date-settings'>
									<Box className='calender-date'>{getMonthDate(okr?.dueDate)} </Box>
									<Typography variant='body2'>{`${t('cycle')}: ${okr?.cycle}`}</Typography>
								</Box>
							</Box>

							<Box className='progressChart'>
								<OkrProgressBar
									parentOkr={[]}
									okr={okr}
									type={'krAlignmentMap'}
									t={t}
									updateProgress={props.updateProgress}
									showEditLoader={props.showEditLoader}
									currentUser={currentUser}
									okrMasterData={props.okrMasterData}
									diagramInstance={props.diagramInstance}
								/>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};
export default StandaloneCard;
