import React, { useState } from 'react';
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
import { LinkIcon, LinkKrIcon, SearchIcon } from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';
import { CancelIcon } from '../../config/svg/Action';

export const TaskKrLinkPopper: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = React.useState(null);
	const [open, setOpen] = useState(false);

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};

	return (
		<>
			<OKRButton
				className='blue-btn link-icon-btn'
				icon={<LinkKrIcon />}
				title={t('linkKR')}
				handleClick={handleClick}
			/>
			<Box className='selected-item selected-kr-linking'>
				<Tooltip
					arrow
					title={
						<Box className='tooltip-text'>
							Your Key Result <br />
							"Kr Name"
						</Box>
					}
				>
					<Box className='kr-linking-name' onClick={handleClick}>
						<LinkIcon />
						<Typography variant='h6'>name</Typography>
					</Box>
				</Tooltip>
				<OKRButton className='cancel-btn' icon={<CancelIcon />} />
			</Box>

			<Popper
				className='task-kr-link-popup'
				open={open}
				anchorEl={anchorEl}
				placement='bottom-start'
				modifiers={{
					flip: {
						enabled: false,
					},
				}}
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
									//onChange={(e) => handleChange(e)}
									//	onKeyDown={(e) => searchClicked(e)}
									InputProps={{
										startAdornment: (
											<InputAdornment position='start'>
												<SearchIcon />
											</InputAdornment>
										),
									}}
								/>
							</Box>

							<Box className='task-link-to-kr-list'>
								<Box className='my-kr-title'>
									<Typography variant='h6'>{t('Search Result (3)')}</Typography>
								</Box>
								<Box className='my-kr-list'>
									<Box className='my-kr-list-box active' key={'item.goalKeyId'} id={`my-kr-${'goalKeyId'}`}>
										<Typography>
											Ensuring that the company is in compliance with all employee laws and regulations that apply to
											it.
										</Typography>
										<Box className='my-kr-info'>
											<Box className='teams-chips'>
												<Tooltip title={'teamName'} arrow>
													<Chip
														// style={{
														// 	//backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
														// 	//color: getRandomColor(item?.colorCode),

														// }}
														label={'TM'}
													/>
												</Tooltip>
											</Box>
											<Box className='my-kr-date'>
												<Typography variant='h6'>Jun 30 (Q2, 2023)</Typography>
											</Box>
										</Box>
									</Box>
									<Box className='my-kr-list-box' key={'item.goalKeyId'} id={`my-kr-${'goalKeyId'}`}>
										<Typography>
											Ensuring that the company is in compliance with all employee laws and regulations that apply to
											it.
										</Typography>
										<Box className='my-kr-info'>
											<Box className='teams-chips'>
												<Tooltip title={'teamName'} arrow>
													<Chip
														// style={{
														// 	//backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
														// 	//color: getRandomColor(item?.colorCode),

														// }}
														label={'TM'}
													/>
												</Tooltip>
											</Box>
											<Box className='my-kr-date'>
												<Typography variant='h6'>Jun 30 (Q2, 2023)</Typography>
											</Box>
										</Box>
									</Box>
									<Box className='my-kr-list-box' key={'item.goalKeyId'} id={`my-kr-${'goalKeyId'}`}>
										<Typography>
											Ensuring that the company is in compliance with all employee laws and regulations that apply to
											it.
										</Typography>
										<Box className='my-kr-info'>
											<Box className='teams-chips'>
												<Tooltip title={'teamName'} arrow>
													<Chip
														// style={{
														// 	//backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
														// 	//color: getRandomColor(item?.colorCode),

														// }}
														label={'TM'}
													/>
												</Tooltip>
											</Box>
											<Box className='my-kr-date'>
												<Typography variant='h6'>Jun 30 (Q2, 2023)</Typography>
											</Box>
										</Box>
									</Box>
									<Box className='my-kr-list-box' key={'item.goalKeyId'} id={`my-kr-${'goalKeyId'}`}>
										<Typography>
											Ensuring that the company is in compliance with all employee laws and regulations that apply to
											it.
										</Typography>
										<Box className='my-kr-info'>
											<Box className='teams-chips'>
												<Tooltip title={'teamName'} arrow>
													<Chip
														// style={{
														// 	//backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
														// 	//color: getRandomColor(item?.colorCode),

														// }}
														label={'TM'}
													/>
												</Tooltip>
											</Box>
											<Box className='my-kr-date'>
												<Typography variant='h6'>Jun 30 (Q2, 2023)</Typography>
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					</ClickAwayListener>
				</Paper>
			</Popper>
		</>
	);
};
