import React, { useEffect, useState } from 'react';
import { ClickAwayListener, TextField, Box, Typography, Chip } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';
import { CrossIcon, EditIcon, TickThinIcon } from '../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import { ErrorIcon, LeaderIcon } from '../svg/formElementIcons';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { SearchUserPopover } from '../../V2/Goals/SearchUserPopover';

export const TextInlineEdit: React.FC<any> = (props) => {
	const { inlineEdit, setInlineEdit, errorText, parentName, updateValue, onSelectedUser, leader } = props;
	const [textValue, setTextValue] = useState<String>('');
	const [saveClicked, setSaveClicked] = React.useState(false);
	const inputRef = React.useRef<any>();
	const [addUserAnchorEl, setAddUserAnchorEl] = useState<HTMLElement | null>(null);
	const [addUserOpen, setAddUserOpen] = useState<boolean>(false);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const { t } = useTranslation();
	const enterFocus = (e: any) => {
		e.currentTarget.setSelectionRange(e.currentTarget.value.length, e.currentTarget.value.length);
	};
	useEffect(() => {
		if (parentName) {
			setTextValue(parentName);
		}
	}, [parentName]);

	const handleClickAway = () => {
		if (textValue !== '') {
			setInlineEdit(false);
			updateValue(textValue);
			setSaveClicked(false);
		} else {
			setSaveClicked(true);
		}
	};
	const handleClick = () => {
		setInlineEdit(true);
	};
	const handleAddUsersClick = (event: any) => {
		setAddUserAnchorEl(addUserAnchorEl ? null : event.currentTarget);
		setAddUserOpen(true);
	};
	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};

	return (
		<Box>
			<Box className='title-inline-field'>
				{!inlineEdit ? (
					<Box className='title-field' id='title-field'>
						<Typography variant='h4'>
							{parentName ? parentName : 'Please enter Parent Name'}
							<OKRButton
								handleClick={(e) => handleClick()}
								className='editIcon'
								icon={<EditIcon />}
								title={t('editTitleLabel')}
								tooltipPlacement={'top'}
							/>
						</Typography>
					</Box>
				) : (
					<ClickAwayListener onClickAway={(e) => handleClickAway()}>
						<Box className='edit-text-field'>
							<TextField
								value={textValue}
								autoFocus
								fullWidth
								onChange={(e) => {
									setTextValue(e.target.value);
									setSaveClicked(true);
								}}
								inputRef={inputRef}
								onFocus={(e) => enterFocus(e)}
								placeholder={t('teamNameLabel')}
								//error={''}
								helperText={
									saveClicked && textValue?.trim() === '' ? (
										<>
											<ErrorIcon />
											{errorText}
										</>
									) : (
										''
									)
								}
							/>
							<Box className='edit-actions'>
								<OKRButton
									className='edit-cancel'
									icon={<CrossIcon />}
									handleClick={(e) => {
										e.preventDefault();
										e.stopPropagation();
										if (textValue !== '' && parentName !== '') {
											setInlineEdit(false);
											setTextValue(parentName);
										} else {
											setSaveClicked(true);
										}
									}}
								/>
								<OKRButton
									className='edit-save'
									icon={<TickThinIcon />}
									handleClick={(e) => {
										e.preventDefault();
										e.stopPropagation();
										updateValue(textValue);
										handleClickAway();
										setSaveClicked(true);
									}}
								/>
							</Box>
						</Box>
					</ClickAwayListener>
				)}
			</Box>
			<Box className='leader-detail'>
				{leader.firstName ? (
					<Box>
						<Chip
							className={'chip'}
							label={`${leader.firstName} ${leader.lastName}`}
							component='h2'
							onDelete={() => {
								onSelectedUser({
									firstName: '',
									lastName: '',
									employeeId: '',
									imagePath: '',
								});
							}}
						/>
					</Box>
				) : (
					<OKRButton
						id='leader-btn'
						className='btn-link'
						icon={<LeaderIcon />}
						text={'Leader'}
						handleClick={(e) => handleAddUsersClick(e)}
					/>
				)}
			</Box>
			<Box className='user-quick-search'>
				<SearchUserPopover
					{...props}
					addContributorAnchorEl={addUserAnchorEl}
					addContributorOpen={addUserOpen}
					setAddContributorOpen={setAddUserOpen}
					setAddContributorAnchorEl={setAddUserAnchorEl}
					isCustomStyle={customStyle}
					onSelectedUser={(user: any) => {
						onSelectedUser(user[0]);
						setAddUserAnchorEl(null);
						setAddUserOpen(false);
					}}
					handleSearchUserInputChange={handleSearchUserInputChange}
					addUserInRole={true} //Flag to role only
					popperAddClassName={'user-quick-search-popover'}
				/>
			</Box>
		</Box>
	);
};
