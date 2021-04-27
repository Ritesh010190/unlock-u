import { Box, Button, IconButton, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { KebabIcon, IndividualSmallIcon, InfoIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import CircularProgress from '../CircularProgress';
import settingIcon from '../../../images/settingIcon.svg';
import { OKRButton } from '../../Common/OKRButton';
import { Enums } from '../../../config/enums';
import { OkrPopperMenu } from '../../V2/Goals/OkrPopperMenu';

export interface CompactStandaloneCardProps {}

const CompactStandaloneCard: React.FC<any> = (props: any) => {
	const { t, handleDeleteOkr, data, currentUser, setOpenDrawer } = props;
	const okr = data.data;

	const handleAcceptDeclineClick = (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		setOpenDrawer({ open, okr, kr, type, KRType });
	};
	return (
		<React.Fragment>
			<Box className='alignment-card compact-view compact-view-orphan'>
				<Box className='objective-section'>
					<Box className='cardHeader'>
						<IconButton className='connect-icon connect-icon-first'>
							<IndividualSmallIcon />
						</IconButton>
						<IconButton className='connect-icon connect-icon-link'>
							<LinkIcon />
						</IconButton>
						<Box className='cardHeader-col1'>
							<Box className='cardFlag'>
								<img src={krFlag} />
							</Box>
							<Box className='okr-after-edit'>
								<Tooltip title={okr?.name} arrow>
									<Typography variant='h4' className='cardTitle'>
										{okr?.name}
									</Typography>
								</Tooltip>
							</Box>
						</Box>
						<Box className='cardHeader-col2'>
							<Box className='progressChart'>
								<CircularProgress percentage={okr?.score} score={okr.score} dueDate={okr.dueDate} />
							</Box>
							<OkrPopperMenu
								poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
								okr={okr}
								type={3}
								t={t}
								handleDeleteOkr={handleDeleteOkr}
								KRType={'Standalone'}
								handleAcceptDeclineClick={handleAcceptDeclineClick}
								{...props}
								currentUser={currentUser}
								poperPlacement={'bottom-start'}
							/>
						</Box>
					</Box>
					<Box className='card-toggle'>
						{okr?.krStatusId === Enums.KR_STATUS_PENDING && (
							<Box className='action-message-wrap'>
								<Box className='action-message'>
									<InfoIcon />
									<Typography variant='body2'>Action Required</Typography>
								</Box>

								<Box className='orphen-action-btn'>
									<OKRButton
										className='button-accept'
										text={'Accept'}
										handleClick={() => setOpenDrawer({ open: true, okr, kr: {}, type: 'accept', KRType: 'Standalone' })}
									/>
									<OKRButton
										className='button-decline'
										text={'Decline'}
										handleClick={() =>
											setOpenDrawer({ open: true, okr, kr: {}, type: 'decline', KRType: 'Standalone' })
										}
									/>
								</Box>
							</Box>
						)}
						{okr?.krStatusId === Enums.KR_STATUS_ACCEPTED && (
							<List className='card-key-result'>
								<ListItem>
									<IndividualSmallIcon /> <Typography variant='body2'>{okr.okrViewContributors.length}</Typography>
								</ListItem>
							</List>
						)}
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default CompactStandaloneCard;
