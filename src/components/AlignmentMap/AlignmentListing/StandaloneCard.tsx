import { Box, Chip, IconButton, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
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
import DatePicker from '../../Common/DatePicker';
import AlertDialog from '../../Common/Dialog';

const StandaloneCard: React.FC<any> = (props: any) => {
	const { t, data, currentUser, setOpenDrawer, setModalProps, handleDeleteOkr, currentCycleEndDate } = props;
	const okr = data.data;
	const [modalDate, setmodalDate] = React.useState<any>({ open: false, type: '', message: '' });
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
	const updateAlignmentDueDate = (date: any) => {
		setmodalDate({ open: true, type: '', message: 'dsdsd', module: '' });
	};
	const handleCloseModal = async (event: any, type: Number) => {
		setmodalDate({ open: false, type: '', message: '', module: '' });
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
							{/*<Box className='okr-field-actions'>
							<OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} />
	                    </Box>*/}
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
									<Box className={`calender-date ${okr?.isMyOkr !== true ? 'no-click' : ''}`}>
										{/*getMonthDate(okr?.dueDate)*/}
										<DatePicker
											currentCycleEndDate={currentCycleEndDate}
											durationCycleDetail={null}
											value={okr.dueDate ? okr.dueDate : okr.dueDate}
											handleDateChange={(date: any) => {
												updateAlignmentDueDate(date);
											}}
											name={''}
											showLabel={false}
											minDate={okr?.startDate}
											maxDate={new Date(currentCycleEndDate)}
											error={''}
											helperText={''}
											format='MMM d'
											handleKeyboardButtonClick={() => {}}
											disableToolbar={false}
											handleEndOfMonthDateSelection={null}
										/>
									</Box>
									<Typography variant='body2'>Cycle: {okr?.cycle}</Typography>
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
			{modalDate.open && (
				<AlertDialog
					module={modalDate.module ? modalDate.module : 'user'}
					message={modalDate.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalDate.open}
				/>
			)}
		</React.Fragment>
	);
};
export default StandaloneCard;
