import { Avatar, Box, Tooltip } from '@material-ui/core';
import React, { useState } from 'react';
import { OKRButton } from '../../../Common/OKRButton';
import { AddIconSvg, MeetingDays, UserCirclePlaceholderIcon } from '../../../../config/svg/CommonSvg';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { SearchUserPopover } from '../../../Common/SearchUserPopover';
import { globalSearchAPIWithTeam } from '../../../../action/search';
import { useDispatch } from 'react-redux';
import { updatePage } from '../../../../action/common';

export const ReviewDates = (props: any) => {
	const { t, pipFormType, pipFormDetails } = props;
	const dispatch = useDispatch();

	const [addReviewerAnchorEl, setAddReviewerAnchorEl] = useState<HTMLElement | null>(null);
	const [addReviewerOpen, setAddReviewerOpen] = useState<boolean>(false);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const [selectedUser, setSelectedUser] = useState<any>(null);

	const handleAddReviewerClick = (event: any) => {
		setAddReviewerAnchorEl(addReviewerAnchorEl ? null : event.currentTarget);
		setAddReviewerOpen(true);
	};

	const onSelectedUser = async (selected: any) => {
		if (Boolean(selected) && selected.length) {
			const selectedUserDetails = selected[0];
			const contributors: any = selectedUser && selectedUser.length ? selectedUser : [];
			const isExist =
				contributors && contributors.length
					? contributors.find((item: any) => item.employeeId === selectedUser.employeeId)
					: null;
			if (!isExist) {
				setSelectedUser([...selectedUser, { ...selectedUserDetails }]);
			}
			setAddReviewerOpen(false);
			setAddReviewerAnchorEl(null);
			setCustomStyle(false);
		}
	};
	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};
	const globalSearchAPIForReviewers = async (query: any, page: any, pageLimit: any, type: any) => {
		return await dispatch(globalSearchAPIWithTeam(query, page, pageLimit, type));
	};
	const updatePageForReviewers = async (page: any) => {
		return await dispatch(updatePage(page));
	};
	console.log('ReviewDates ===> ', pipFormDetails, selectedUser);
	// reviewDateError

	return (
		<Box className='review-date-area'>
			<Box className='review-date-box'>
				<Box className='set-timeline-area'>
					<Box className='calender-date'>
						<Box className='timeline-field'>
							<Box className='calendar-btn'>
								<OKRButton icon={<MeetingDays />} text={'Select date'} />
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='pip-add-reviewer'>
					<Box className='review-initiator'>
						<Tooltip arrow title={'Navin Pratap Sengar'}>
							<Avatar className='avatar-default' src='' />
						</Tooltip>
					</Box>
					<Box className='review-others'>
						<UserCirclePlaceholderIcon />
						<UserAvatarGroup
							{...props}
							contributorClassName={'contributor-details-popover'}
							isButtonVisible={true}
							handleAddUserClick={handleAddReviewerClick}
							isOnHoverVisible={true}
							assignedUserDetails={[]}
							isUserPlaceholder={true}
							subTitle={' '}
							helpText={' '}
							max={4}
							//isUserAvatarClick={type !== 'Add' && editableDetails ? true : false}
							//handleUserAvatarClick={handleUserAvatarClick}
							isDisabled={pipFormType === 'View' ? true : false}
						/>
						<OKRButton className='add-btn2' icon={<AddIconSvg />} handleClick={handleAddReviewerClick} />
					</Box>
				</Box>
			</Box>
			{/* <Box className='review-date-box'>
				<Box className='set-timeline-area'>
					<Box className='calender-date'>
						<Box className='timeline-field'>
							<Box className='calendar-btn'>
								<OKRButton icon={<MeetingDays />} text={'Select date'} />
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='pip-add-reviewer'>
					<Box className='review-initiator'>
						<Tooltip arrow title={'Navin Pratap Sengar'}>
							<Avatar className='avatar-default' src='' />
						</Tooltip>
					</Box>
					<Box className='review-others'>
						<UserCirclePlaceholderIcon />
						<UserAvatarGroup
							{...props}
							contributorClassName={'contributor-details-popover'}
							isButtonVisible={true}
							handleAddUserClick={handleAddReviewerClick}
							isOnHoverVisible={true}
							assignedUserDetails={[]}
							max={4}
							//isUserAvatarClick={type !== 'Add' && editableDetails ? true : false}
							//handleUserAvatarClick={handleUserAvatarClick}
							isDisabled={type === 'View' ? true : false}
						/>
						<OKRButton className='add-btn2' icon={<AddIconSvg />} handleClick={handleAddReviewerClick} />
					</Box>
				</Box>
			</Box>
			<Box className='review-date-box'>
				<Box className='set-timeline-area'>
					<Box className='calender-date'>
						<Box className='timeline-field'>
							<Box className='calendar-btn'>
								<OKRButton icon={<MeetingDays />} text={'Select date'} />
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='pip-add-reviewer'>
					<Box className='review-initiator'>
						<Tooltip arrow title={'Navin Pratap Sengar'}>
							<Avatar className='avatar-default' src='' />
						</Tooltip>
					</Box>
					<Box className='review-others'>
						<UserCirclePlaceholderIcon />
						<UserAvatarGroup
							{...props}
							contributorClassName={'contributor-details-popover'}
							isButtonVisible={true}
							handleAddUserClick={handleAddReviewerClick}
							isOnHoverVisible={true}
							assignedUserDetails={[]}
							max={4}
							//isUserAvatarClick={type !== 'Add' && editableDetails ? true : false}
							//handleUserAvatarClick={handleUserAvatarClick}
							isDisabled={type === 'View' ? true : false}
						/>
						<OKRButton className='add-btn2' icon={<AddIconSvg />} handleClick={handleAddReviewerClick} />
					</Box>
				</Box>
			</Box>
			<Box className='review-date-box'>
				<Box className='set-timeline-area'>
					<Box className='calender-date'>
						<Box className='timeline-field'>
							<Box className='calendar-btn'>
								<OKRButton icon={<MeetingDays />} text={'Select date'} />
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='pip-add-reviewer'>
					<Box className='review-initiator'>
						<Tooltip arrow title={'Navin Pratap Sengar'}>
							<Avatar className='avatar-default' src='' />
						</Tooltip>
					</Box>
					<Box className='review-others'>
						<UserCirclePlaceholderIcon />
						<UserAvatarGroup
							{...props}
							contributorClassName={'contributor-details-popover'}
							isButtonVisible={true}
							handleAddUserClick={handleAddReviewerClick}
							isOnHoverVisible={true}
							assignedUserDetails={[]}
							max={4}
							//isUserAvatarClick={type !== 'Add' && editableDetails ? true : false}
							//handleUserAvatarClick={handleUserAvatarClick}
							isDisabled={type === 'View' ? true : false}
						/>
						<OKRButton className='add-btn2' icon={<AddIconSvg />} handleClick={handleAddReviewerClick} />
					</Box>
				</Box>
			</Box> */}
			<Box className='review-date-box more-dates-box'>
				<OKRButton className='more-dates-btn' text={t('More Dates')} icon={<AddIconSvg />} />
			</Box>
			{addReviewerOpen && (
				<SearchUserPopover
					{...props}
					addContributorAnchorEl={addReviewerAnchorEl}
					addContributorOpen={addReviewerOpen}
					setAddContributorOpen={setAddReviewerOpen}
					setAddContributorAnchorEl={setAddReviewerAnchorEl}
					isCustomStyle={customStyle}
					onSelectedUser={onSelectedUser}
					handleSearchUserInputChange={handleSearchUserInputChange}
					popperAddClassName={'user-quick-search-popover check-ins-quick-search'}
					customId={'role-card-src-field'}
					isOwnerSearch={true}
					globalSearchAPIWithTeam={globalSearchAPIForReviewers}
					updatePage={updatePageForReviewers}
				/>
			)}
		</Box>
	);
};
