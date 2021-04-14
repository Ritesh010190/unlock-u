import { Avatar, Box, Button, IconButton, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import '../../../styles/alignmentMap.scss';
import calendarSmall from '../../../images/calendarSmall.svg';
import { KebabIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../images/krFlag.svg';
import cardLink from '../../images/cardLink.svg';
import { AddIconSvg, ProfileIcon } from '../../../config/svg/CommonSvg';
import { AvatarGroup } from '@material-ui/lab';
import OKRFlag from '../../../images/okrFlag.svg';
import settingIcon from '../../../images/settingIcon.svg';
import infoIcon from '../../../images/infoIcon.svg';
import CircularProgress from '../CircularProgress';

const StandaloneCard: React.FC<any> = (props: any) => {
	return (
		<React.Fragment>
			<Box className="standaloneCard">
				<Box className="wrapper-grey">
					<Box className="cardHeader">
						<Box className="cardFlag">
							<img src={OKRFlag} />
						</Box>
						<Box className="okrTitle">
							<Typography>Increase the % of closed positions from internal recommendations from 10% to 25%</Typography>
						</Box>
						<Box>
							<IconButton size='small' aria-haspopup='true' className='kebabIcon'>
								<KebabIcon />
							</IconButton>
						</Box>
					</Box>

					<Box className="actionKeyResult">
						<Box className="keyRes">
							<img src={settingIcon} /> Key Result
						</Box>

						<Box className="actions">
							<img src={infoIcon} /> Action Required
						</Box>

						<Box className="okrActionsBtn">
							<Button className="btn button-accept">Accept</Button>
							<Button className="btn button-decline">Decline</Button>
						</Box>
					</Box>

					<Box className='alignedRow'>
						<Box className='usersAligned'>
							<Avatar
								key={0}
								alt={'VR'}
								className='baseUser'>
								VR
							</Avatar>
						</Box>

						<Box className='cycleProgress'>
							<Box className='quaterCycle'>
								<Box className='dateBox'>
									Mar 19
								<Box className='calendarIcon'>
										<img src={calendarSmall} />
									</Box>
								</Box>
								<Box className='cycle'>Cycle: Q1, 2021</Box>
							</Box>

							<Box className='progressChart'>
								<CircularProgress percentage={0} />
							</Box>
						</Box>
					</Box>

				</Box>
			</Box>
		</React.Fragment>
	)
};
export default StandaloneCard;
