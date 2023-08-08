import React, { useState, useEffect } from 'react';
import {
	Box,
	ClickAwayListener,
	InputAdornment,
	List,
	ListItem,
	Paper,
	Popper,
	Tooltip,
	Typography,
	TextField,
	Chip,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CancelIconSvg, LinkIcon, LinkKrIcon, SearchIcon } from '../../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../../Common/OKRButton';
import { CancelIcon } from '../../../../../config/svg/Action';
import { AnimatedIcon } from '../../../../Common/AnimatedIcon';
import noRecordFound from '../../../../../images/search-placeholder.svg';
import { MultiSelectForm } from '../../../CommonComponent/MultiSelectForm';
import { getParentTeam } from '../../../../../action/organization';
import { useDispatch } from 'react-redux';

export const FormSelectPopper: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [anchorEl, setAnchorEl] = React.useState(null);
	const [open, setOpen] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = React.useState(false);
	const [teamFormData, setTeamFormData] = useState<any>({ parentId: 0 });

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};

	const handlePopperScroll = (event: any, elementId: any) => {
		setTimeout(function () {
			let element = document.getElementById(elementId);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
			}
		}, 100);
	};
	const getParentTeamCall = async (data: any) => {
		return await dispatch(getParentTeam(data));
	};
	const setTeamFieldData = (field: string, value: any) => {
		setTeamFormData({ ...teamFormData, [field]: value });
	};

	return (
		<>
			{/* <OKRButton
				className='blue-btn link-icon-btn'
				icon={<LinkKrIcon />}
				title={t('linkKR')}
				handleClick={(e) => {
					handleClick(e);
					//handlePopperScroll(e, 'krLinkPopup');
				}}
			/>

			<Popper
				className={`task-kr-link-popup }`}
				open={open}
				anchorEl={anchorEl}
				placement='bottom-start'
				modifiers={{
					flip: {
						enabled: false,
					},
				}}
				id={'krLinkPopup'}
			>
				<Paper>
					<ClickAwayListener onClickAway={handleClose}>
						<Box className='task-kr-link-popup-inner'>
							<Box className='search-kr'>
								<TextField
									className='search-text-field'
									id='user-src-field'
									placeholder={t('srcKeyResult')}
									fullWidth
									value={''}
									//onChange={handleKrSearchChange}
									InputProps={{
										startAdornment: (
											<InputAdornment position='start'>
												<SearchIcon />
											</InputAdornment>
										),
										endAdornment: (
											<InputAdornment position='end'>
												<OKRButton
													className={'editIcon'}
													icon={<CancelIcon />}
													title={t('clear')}
													tooltipPlacement={'top'}
												/>
											</InputAdornment>
										),
									}}
								/>
							</Box>

							<Box className='search-no-record'>
								<Box className='no-record-message'>
									<Typography variant='h2'>{t('noRecordFound')}</Typography>
									<Typography variant='h6' className='no-sentence-case'>
										{t('noRecordFoundSecondary')}
									</Typography>
									<AnimatedIcon
										className=''
										width='250'
										type='image/svg+xml'
										alt={t('noRecordFoundSecondary')}
										imagePath={noRecordFound}
									/>
								</Box>
							</Box>
						</Box>
					</ClickAwayListener>
				</Paper>
			</Popper> */}
			<MultiSelectForm
				key={'parentId'}
				id='team-org-dropdown'
				selectedOptions={teamFormData.parentId}
				onSelectOption={(value: any) => {
					setTeamFieldData('parentId', value);
				}}
				fieldMap={{
					label: 'teamName',
					value: 'teamId',
					imagePath: 'logoImagePath',
					secondaryText: 'teamHeadName',
					count: 'employeeCount',
				}}
				placeHolder={t('searcTeamLabel')}
				isMulti={true}
				isSingleSelection={true}
				getOptions={getParentTeamCall}
				closeMenuOnSelect={true}
				selectClassName={'select-search-dropdown select-search-team-dropdown select-search-icon'}
				selectClassNamePrefix={'react-select'}
				error={''}
				// helperText={
				// 	formError['ParentId'] && (
				// 		<>
				// 			<ErrorIcon />
				// 			{(formError['ParentId'] && formError['ParentId']) || ''}
				// 		</>
				// 	)
				// }
				//disabled={isEditForm === true}
				isMenuOpen={setIsMenuOpen}
				hideLoadMore={true}
			/>
		</>
	);
};
