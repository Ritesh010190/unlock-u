import { Avatar, Box, Button, IconButton, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import '../../../styles/alignmentMap.scss';
import OKRFlag from '../../../images/okrFlag.svg';
import calendarSmall from '../../../images/calendarSmall.svg';
import { KebabIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import cardLink from '../../../images/cardLink.svg';
import { AddIconSvg, ProfileIcon } from '../../../config/svg/CommonSvg';
import { AvatarGroup } from '@material-ui/lab';
import CircularProgress from '../CircularProgress';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { Enums } from '../../../config/enums';
import { getMonthDate } from '../../../config/utils';

export interface RelaxedCardProps {}

const ObjectiveCard: React.FC<any> = (props: any) => {
	const { currentUser, data } = props;
	const okr = data.data;
	console.log('okr', okr);
	return (
		<React.Fragment>
			<Box className='relaxedCard'>
				<Box className='cardHeader'>
					<Box className='cardFlag'>
						<img src={OKRFlag} />
					</Box>
					<Typography className='cardTitle'>{okr?.name}</Typography>

					<Box>
						<IconButton size='small' aria-haspopup='true' className='kebabIcon'>
							<KebabIcon />
						</IconButton>
					</Box>
				</Box>

				<Box className='alignedRow'>
					<Box className='usersAligned'>
						<UserAvatarGroup
							{...props}
							contributorDetails={
								okr.okrViewContributors && okr.okrViewContributors.length
									? okr.okrViewContributors.filter(
											(items: any) => items.goalStatusId && items.goalStatusId === Enums.KR_STATUS_ACCEPTED
									  )
									: []
							}
							addButtonClassName='add-btn'
							avatarClassName=''
							isButtonVisible={false}
							max={3}
							loginUserAvatar={okr}
							currentUser={currentUser}
							contributorDetailsType={true}
							isOnHoverVisible={false}
						/>
					</Box>

					<Box className='cycleProgress'>
						<Box className='quaterCycle'>
							<Box className='dateBox'>
								{getMonthDate(okr?.dueDate)}
								<Box className='calendarIcon'>
									<img src={calendarSmall} />
								</Box>
							</Box>
							<Box className='cycle'>{okr.cycle ? `Cycle: ${okr.cycle}` : ''}</Box>
						</Box>

						<Box className='progressChart'>
							<CircularProgress percentage={okr?.score} />
						</Box>
					</Box>
				</Box>

				<Box className='krList'>
					{okr.myGoalsDetails &&
						okr.myGoalsDetails.map((kr: any, index: Number) => (
							<Box className='item' key={`kr_${kr?.goalKeyId}`}>
								<img src={krFlag} />
								<Tooltip arrow placement='top' title={kr?.keyNotes}>
									<Typography className='details'>{kr?.keyDescription}</Typography>
								</Tooltip>
								<Box className='percentage'>{kr?.score}</Box>
								<IconButton
									size='small'
									// className="krOption"
								>
									<KebabIcon />
								</IconButton>
							</Box>
						))}
				</Box>

				<Box className='connectLink'>
					<img src={cardLink} />
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default ObjectiveCard;
