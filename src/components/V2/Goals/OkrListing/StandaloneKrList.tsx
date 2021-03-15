import React, { Fragment, useEffect, useRef, useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Popper, Tooltip, Typography } from '@material-ui/core';
import { DragIndicator, InfoIcon, LinkIcon, ContributorIcon } from '../../../../config/svg/CommonSvg';
import DatePicker from '../../../Common/DatePicker';
import { OKRButton } from '../../../Common/OKRButton';
import { OkrFieldActions } from '../OkrFieldAction';
import { getMonthDate } from '../../../../config/utils';
import { OkrProgressBar } from './OkrProgressBar';
import { Enums } from '../../../../config/enums';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { OkrPopperMenu } from '../OkrPopperMenu';
import { OkrTextEdit } from './OkrTextEdit';
import { OkrDescriptionPopover } from './OkrDescriptionPopover';

export const StandaloneKrList: React.FC<any> = (props) => {
	const {
		provided,
		showActionButton,
		getItemStyle,
		snapshot,
		okr,
		setOpenDrawer,
		handleListAction,
		showGoalAndKrAttribute,
		showEditLoader,
		showAddToObjective,
		handleDeleteOkr,
		updateTextValue,
		handleClickInputAway,
		updateName,
		isLocked,
		t,
		updateProgress,
		handleAddUserClick,
		currentUser,
		handleBecomeAContributorClick,
	} = props;

	const handleAcceptDeclineClick = (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		setOpenDrawer({ open, okr, kr, type, KRType });
	};
	const TooltipObjOrphan = (props: any, e: any) => {
		const [anchorEl, setAnchorEl] = React.useState(null);
		const handleClick = (event: any) => {
			setAnchorEl(anchorEl ? null : event.currentTarget);
		};
		const open = Boolean(anchorEl);
		const handleClose = () => {
			setAnchorEl(null);
		};
		const divRef = useRef<any>(null);
		const divtoolRef = useRef<any>(null);
		const [allowTooltip, setAllowTooltip] = useState(false);

		useEffect(() => {
			if (!allowTooltip && divRef.current.scrollHeight > divRef.current.offsetHeight) {
				setAllowTooltip(true);
			} else {
				if (okr.objectiveDescription) {
					var elem = document.createElement('span');
					elem.className = 'description-arrow';
					elem.innerHTML = 'arrow';
					elem.onclick = function (event: any) {
						setAnchorEl(anchorEl ? null : event.currentTarget);
					};

					divtoolRef.current.appendChild(elem);
				}
			}
		}, []);

		//	console.log(objName, description, data);
		if (allowTooltip) {
			return (
				<Fragment>
					<Tooltip title={okr.keyDescription} arrow>
						<Typography variant='h4' className='withTooltip' ref={divRef}>
							{okr.keyDescription}
						</Typography>
					</Tooltip>
					{okr.objectiveDescription && (
						<Fragment>
							<Tooltip title={'Description'} arrow>
								<span onClick={handleClick} className='description-arrow description-arrow-tooltip'>
									arrow
								</span>
							</Tooltip>
							<Popper className='okr-description-popup' open={open} anchorEl={anchorEl} placement='bottom-start'>
								<ClickAwayListener onClickAway={handleClose}>
									<Box className='textarea-expand' dangerouslySetInnerHTML={{ __html: okr.objectiveDescription }}></Box>
								</ClickAwayListener>
							</Popper>
						</Fragment>
					)}
				</Fragment>
			);
		}
		return (
			<Fragment>
				<Typography variant='h4' className='withoutTooltip' ref={divRef}>
					<Fragment>
						{okr.keyDescription}
						{okr.objectiveDescription && (
							<Tooltip title={'Description'} arrow>
								<span ref={divtoolRef} className='des-without-tooltip'></span>
							</Tooltip>
						)}
					</Fragment>
				</Typography>
				{okr.objectiveDescription && (
					<Popper className='okr-description-popup' open={open} anchorEl={anchorEl} placement='bottom-start'>
						<ClickAwayListener onClickAway={handleClose}>
							<Box className='textarea-expand' dangerouslySetInnerHTML={{ __html: okr.objectiveDescription }}></Box>
						</ClickAwayListener>
					</Popper>
				)}
			</Fragment>
		);
	};
	return (
		<Box
			ref={provided.innerRef}
			{...provided.draggableProps}
			{...provided.dragHandleProps}
			className='my-obj-listing'
			key={`okr${okr.goalKeyId}`}
			id={`myGoal${okr.goalKeyId}`}
			onClick={(e) => showActionButton(e, okr)}
			style={getItemStyle(snapshot.isDragging, provided.draggableProps.style)}
		>
			<Box className='my-obj-listing-content kr-listing-content orphen-kr-content'>
				<Box className='my-obj-listing-inner'>
					<List component='ul'>
						<ListItem className='okr-col1 okr-drag-wrap'>
							<Box className='okr-objective'>
								<DragIndicator />
								{!okr.edit ? (
									<Box className='okr-after-edit'>
										{/*<Tooltip title={okr.keyDescription} arrow>
											<Typography variant='h4'>{okr.keyDescription}</Typography>
										</Tooltip>
								{okr.objectiveDescription && <OkrDescriptionPopover description={okr.objectiveDescription} />}*/}
										<TooltipObjOrphan />
									</Box>
								) : (
									<Fragment>
										<OkrTextEdit
											updateName={updateName}
											updateTextValue={updateTextValue}
											handleClickInputAway={handleClickInputAway}
											okr={okr}
											goalType={3}
											showEditLoader={showEditLoader}
										/>
									</Fragment>
								)}
							</Box>
							<Box className='okr-keys card-toggle'>
								<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />

								{currentUser && (
									<Fragment>
										<OKRButton
											className='button-gray-border'
											icon={<ContributorIcon />}
											title={t('becomeAContributor')}
											text={t('becomeAContributor')}
											handleClick={(event: any) => handleBecomeAContributorClick(event, null, okr)}
										/>

										{/*	<Box className='people-action-message-wrap'>
																<Box className='action-message'>
																	<InfoIcon />
																	<Typography variant='body2'>Awaiting response from User</Typography>
																</Box>
																<Box className='action-message'>
																	<CircleCheckIcon />
																	<Typography variant='body2'>Aligned as Contributor</Typography>
																</Box>
																<Box className='action-message'>
																	<Typography variant='body2' className='declined-text'>
																		Declined
																	</Typography>
																</Box>
													</Box>*/}
									</Fragment>
								)}
								{okr.krStatusId === Enums.KR_STATUS_PENDING && !isLocked && (
									<Box className='action-message-wrap'>
										<Box className='action-message'>
											<InfoIcon />
											<Typography variant='body2'>Action Required</Typography>
										</Box>

										<Box className='orphen-action-btn'>
											<OKRButton
												className='button-accept'
												text={'Accept'}
												handleClick={() =>
													setOpenDrawer({ open: true, okr, kr: {}, type: 'accept', KRType: 'Standalone' })
												}
											/>
											<OKRButton
												className='button-decline'
												text={'Decline'}
												handleClick={() =>
													setOpenDrawer({ open: true, okr, kr: {}, type: 'decline', KRType: 'Standalone' })
												}
											/>
										</Box>
									</Box>
								)}
								{okr.krStatusId === Enums.KR_STATUS_ACCEPTED &&
									!isLocked &&
									!currentUser &&
									okr?.goalStatusId !== Enums.THREE && (
										<OkrFieldActions
											handleListAction={handleListAction}
											showGoalAndKrAttribute={showGoalAndKrAttribute}
											showEditLoader={showEditLoader}
											okr={okr}
											type={3}
											showAddToObjective={showAddToObjective}
										/>
									)}
							</Box>
						</ListItem>
						<ListItem className='okr-col2'>
							<UserAvatarGroup
								contributorDetails={
									okr.contributors && okr.contributors.length
										? okr.contributors.filter(
												(item: any) => item.krStatusId === Enums.KR_STATUS_ACCEPTED && !item.isSource
										  )
										: []
								}
								addButtonClassName='add-btn'
								avatarClassName=''
								isButtonVisible={!isLocked && okr.krStatusId === Enums.KR_STATUS_ACCEPTED ? true : false}
								handleAddUserClick={(event: any) => handleAddUserClick(event, null, okr)}
								max={3}
								loginUserAvatar={
									okr.contributors && okr.contributors.length
										? okr.contributors.find((item: any) => item.isSource)
											? okr.contributors.find((item: any) => item.isSource)
											: okr
										: okr
								}
								currentUser={currentUser}
							/>
						</ListItem>
						<ListItem className='okr-col3'>
							<Box className='date-settings'>
								<Box className='calender-date'>
									{getMonthDate(okr.dueDate)}
									{/* commented for now */}
									{/* {okr.krStatusId === Enums.KR_STATUS_ACCEPTED ? (
										<DatePicker
											currentCycleEndDate={currentCycleEndDate}
											value={okr.dueDate}
											handleDateChange={(date: any) => handleDateChange(date, okr, 'okr')}
											name={''}
											showLabel={false}
											minDate={new Date()}
											maxDate={new Date(okr.dueDate)}
											error={''}
											helperText={''}
											format='MMM d'
											open={openCalender}
											handleKeyboardButtonClick={handleKeyboardButtonClick}
											disableToolbar={false}
											durationCycleDetail={durationCycleDetail}
											handleEndOfMonthDateSelection={(detail: any) =>
												handleKREndOfMonthDateSelection(detail.endOfMonthDate, okr, 'okr')
											}
											module='goal'
										/>
									) : (
										getMonthDate(okr.dueDate)
									)} */}
								</Box>
								<Typography variant='body2'>{okr.dueCycle ? `Cycle: ${okr.dueCycle}` : ''}</Typography>
							</Box>
						</ListItem>
						<ListItem className='okr-col4'>
							<OkrProgressBar
								parentOkr={[]}
								okr={okr}
								type={'kr'}
								t={t}
								updateProgress={updateProgress}
								currentUser={currentUser}
							/>
							<OkrPopperMenu
								okr={okr}
								type={3}
								t={t}
								handleDeleteOkr={handleDeleteOkr}
								KRType={'Standalone'}
								handleAcceptDeclineClick={handleAcceptDeclineClick}
								{...props}
								currentUser={currentUser}
							/>
						</ListItem>
					</List>
				</Box>
			</Box>
		</Box>
	);
};
