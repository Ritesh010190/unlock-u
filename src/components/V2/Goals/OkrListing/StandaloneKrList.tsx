import React from 'react';
import { Box, Button, Collapse, List, ListItem, TextField, Tooltip, Typography } from '@material-ui/core';
import { AddIconSvg, InfoIcon, LinkIcon } from '../../../../config/svg/CommonSvg';
import DatePicker from '../../../Common/DatePicker';
import { OKRButton } from '../../../Common/OKRButton';
import { OkrFieldActions } from '../OkrFieldAction';
import { getMonthDate } from '../../../../config/utils';
import { OkrProgressBar } from './OkrProgressBar';
import { Enums } from '../../../../config/enums';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';

export const StandaloneKrList: React.FC<any> = (props) => {
	const {
		provided,
		showActionButton,
		getItemStyle,
		snapshot,
		okr,
		handleDateChange,
		openCalender,
		handleKeyboardButtonClick,
		durationCycleDetail,
		handleKREndOfMonthDateSelection,
		setOpenDrawer,
	} = props;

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
								{/* <DragIndicator /> */}
								<Box>
									<Tooltip title={okr.keyDescription} arrow>
										<Typography variant='h4'>{okr.keyDescription}</Typography>
									</Tooltip>
								</Box>
							</Box>
							<Box className='okr-keys card-toggle'>
								<OKRButton className='btn3 btn3-gray btn-collapsed' icon={<LinkIcon />} text={'Key Result'} />

								{okr.krStatusId === Enums.KR_STATUS_PENDING && (
									<Box className='action-message-wrap'>
										<Box className='action-message'>
											<InfoIcon />
											<Typography variant='body2'>Action Required</Typography>
										</Box>

										<Box className='orphen-action-btn'>
											<OKRButton className='btn6 accept-btn' text={'Accept'} handleClick={() => setOpenDrawer(true)} />
											<OKRButton className='btn6 decline-btn' text={'Decline'} />
										</Box>
									</Box>
								)}
								{okr.krStatusId === Enums.KR_STATUS_ACCEPTED && <OkrFieldActions />}
							</Box>
						</ListItem>
						<ListItem className='okr-col2'>
							<Button className='add-btn2'>
								<UserAvatarGroup
									contributorDetails={okr.contributors}
									addButtonClassName='add-btn'
									avatarClassName=''
									isButtonVisible={okr.krStatusId === Enums.KR_STATUS_ACCEPTED ? true : false}
									max={3}
								/>
							</Button>
						</ListItem>
						<ListItem className='okr-col3'>
							<Box className='date-settings'>
								<Box className='calender-date'>
									<DatePicker
										value={getMonthDate(okr.dueDate)}
										handleDateChange={handleDateChange}
										name={''}
										showLabel={false}
										minDate={new Date()}
										maxDate={new Date()}
										error={''}
										helperText={''}
										format='MMM d'
										open={openCalender}
										handleKeyboardButtonClick={handleKeyboardButtonClick}
										disableToolbar={false}
										durationCycleDetail={durationCycleDetail}
										handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
										module='goal'
									/>
								</Box>
								<Typography variant='body2'>{okr.dueCycle ? `Cycle ${okr.dueCycle}` : ''}</Typography>
							</Box>
						</ListItem>
						<ListItem className='okr-col4'>
							<OkrProgressBar okr={okr} type={'kr'} />
						</ListItem>
					</List>
				</Box>
			</Box>
		</Box>
	);
};
