import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import {
	Avatar,
	Badge,
	Box,
	ClickAwayListener,
	FormControlLabel,
	Grow,
	List,
	ListItem,
	Paper,
	Popper,
	Switch,
	Typography,
} from '@material-ui/core';
import '../../../styles/pages/recognize/recognition.scss';
import { OKRButton } from '../../Common/OKRButton';
import rockStar from '../../../images/rockstar.svg';
import teamPlayer from '../../../images/team-player.svg';
import thankYou from '../../../images/thank-you.svg';
import { DownFilledArrow } from '../../../config/svg/ArrowSvg';
import { RecognizeBadges } from '../../Common/RecognizeBadges';
import { getFameOfWallBadges, getRecognizationBadges } from '../../../action/recognize';
import { formatFeedbackDate, getUserDetails } from '../../../config/utils';
import { OKRPopper } from '../../Common/OKRPopper';

export const FameBadgesWall = (props: any) => {
	const { t } = useTranslation();
	const [fameWallBadgesData, setFameWallBadgesData] = useState<any[]>([]);

	const dispatch = useDispatch();
	const userDetail = getUserDetails();

	const { fameWallBadgesResponse } = useSelector((state: any) => state.recognizeReducer);
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};

	useEffect(() => {
		const startDate = props.selectedDateRange?.start?._d || props.startDateValue; //TODO:: fix this data
		const endDate = props.selectedDateRange?.end?._d || new Date();
		dispatch(
			getFameOfWallBadges({
				pageIndex: 1,
				pageSize: 10,
				employeeId: userDetail.employeeId,
				startDate: formatFeedbackDate(startDate),
				endDate: formatFeedbackDate(endDate),
			})
		);
	}, []);

	useEffect(() => {
		setFameWallBadgesData(fameWallBadgesResponse);
	}, [fameWallBadgesResponse]);

	const toggleMyPost = (event: any) => {
		if (event.target.checked) {
			setFameWallBadgesData(fameWallBadgesResponse.filter((item: any) => item.isGivenByManager));
		} else {
			setFameWallBadgesData(fameWallBadgesResponse);
		}
	};

	return (
		<Box className='recognize-badge-wrapper'>
			<Box className='wall-of-fame-head'>
				<Typography variant='subtitle2'>My Wall of Fame</Typography>
				<Box className='given-by-switch'>
					<FormControlLabel
						control={<Switch name='isMyPostFilter' onChange={toggleMyPost} />}
						label='Given by Managers'
					/>
				</Box>
			</Box>
			<Box className='recognize-badge-wrapper-inner'>
				{fameWallBadgesData?.length > 0 &&
					fameWallBadgesData.map((badgesData: any) => {
						return (
							<>
								{badgesData.recognitionImageMappings.map((item: any) => {
									return (
										<Box
											className='recognize-badge-box'
											aria-owns={open ? 'mouse-over-popover' : undefined}
											aria-haspopup='true'
											onMouseEnter={handleOpen}
											onMouseLeave={handleClose}
										>
											<Box className='recognize-badge-icon'>
												<Badge
													badgeContent={4}
													anchorOrigin={{
														vertical: 'bottom',
														horizontal: 'right',
													}}
													className={'badge-anchor-bottom'}
												>
													<img src={item.imageFilePath} alt='' />
												</Badge>
											</Box>
											<Typography variant='h6'>{item.name}</Typography>
										</Box>
									);
								})}
								{open && (
									<OKRPopper
										{...props}
										children={
											<>
												<List>
													<ListItem>
														<Box className='user-info'>
															<Box className='user-img'>
																<Avatar />
															</Box>
															<Box className='user-info-details'>
																<Typography variant='h4'>Aashish Juyal</Typography>
																<Typography variant='subtitle2'>test@unlockokr.com</Typography>
															</Box>
														</Box>
														<Box className='recognize-badge-count'>4</Box>
													</ListItem>
													<ListItem>
														<Box className='user-info'>
															<Box className='user-img'>
																<Avatar />
															</Box>
															<Box className='user-info-details'>
																<Typography variant='h4'>Ritesh Shrivastava</Typography>
																<Typography variant='subtitle2'>test@unlockokr.com</Typography>
															</Box>
														</Box>
														<Box className='recognize-badge-count'>2</Box>
													</ListItem>
												</List>
											</>
										}
										openPopper={open}
										anchorEl={anchorEl}
										setOpenPopper={setOpen}
										setAnchorEl={setAnchorEl}
										popperContainer={true}
										popperClassName={'recognize-badge-dropdown'}
										handlePopperClose={handleClose}
									/>
								)}
							</>
						);
					})}
			</Box>
		</Box>
	);
};
