import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import {
	Badge,
	Box,
	ClickAwayListener,
	FormControlLabel,
	Grow,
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

export const FameBadgesWall = (props: any) => {
	const { t } = useTranslation();
	const [fameWallBadgesData, setFameWallBadgesData] = useState<any[]>([]);

	const dispatch = useDispatch();
	const userDetail = getUserDetails();

	const { fameWallBadgesResponse } = useSelector((state: any) => state.recognizeReducer);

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
										<Box className='recognize-badge-box active'>
											<Box className='recognize-badge-icon'>
												<Badge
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
							</>
						);
					})}
			</Box>
		</Box>
	);
};
