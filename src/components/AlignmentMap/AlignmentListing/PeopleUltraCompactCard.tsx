import { Box, IconButton, Typography } from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon } from '../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { getOkrProgressDetails } from '../../../config/utils';

export interface PeopleUltraCompactCardProps {}

const PeopleUltraCompactCard: React.FC<any> = (props: any) => {
	const { currentUser, data, t } = props;
	const okr = data.data;
	const { color } = getOkrProgressDetails({
		value: okr.score || okr.krScore,
		dueDate: okr.cycleEndDate || okr.cycleEndDate,
	});
	return (
		<React.Fragment>
			<Box className='people-view-card people-ultra-view'>
				<Box className='people-view-card-inner'>
					<Box className='people-header'>
						{data?.data.isContributorExist === true && data?.data.isParent === false && (
							<IconButton className='connect-icon connect-icon-first'>
								<IndividualSmallIcon />
							</IconButton>
						)}
						{data?.data.isContributorExist === false && data?.data.isParent === true && (
							<IconButton className='connect-icon connect-icon-first'>
								<IndividualSmallIcon />
							</IconButton>
						)}
						{data?.data.isSourceExist === true && data?.data.isParent === true && (
							<IconButton className='connect-icon connect-icon-arrow'>
								<RightArrowIcon />
							</IconButton>
						)}
						{data?.data.isSourceExist === false && data?.data.isParent === false && (
							<IconButton className='connect-icon connect-icon-arrow'>
								<RightArrowIcon />
							</IconButton>
						)}
						<Box className='people-header-col1'>
							<UserAvatarGroup
								avatarClassName=''
								isButtonVisible={false}
								isButtonDisable={true}
								avatarGroupClassName='contributor-user-avatar'
								loginUserAvatar={
									okr.okrViewContributors && okr.okrViewContributors.length
										? okr.okrViewContributors.find((itemKR: any) => itemKR.userType === 'Owner')
											? okr.okrViewContributors.find((itemKR: any) => itemKR.userType === 'Owner')
											: okr
										: okr
								}
							/>
							<Box className='contributor-people-info'>
								<Typography variant='h4'>{`${data?.data.firstName} ${data?.data.lastName}`}</Typography>
							</Box>
						</Box>
						<Box className='people-header-col2'>
							<Box className='progressText'>
								<Typography variant='body1' style={{ color: color }}>
									{okr?.score}%
								</Typography>
							</Box>
							<OkrPopperMenu
								poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
								okr={okr}
								type={1}
								t={t}
								currentUser={currentUser}
								handleDeleteOkr={() => {}}
								poperPlacement={'bottom-start'}
								peopleMap={true}
								poperContainer={false}
								{...props}
							/>
						</Box>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default PeopleUltraCompactCard;
