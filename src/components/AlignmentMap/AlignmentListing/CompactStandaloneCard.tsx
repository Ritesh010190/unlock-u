import { Box, Button, IconButton, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { KebabIcon, IndividualSmallIcon, InfoIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import CircularProgress from '../CircularProgress';
import settingIcon from '../../../images/settingIcon.svg';
import { OKRButton } from '../../Common/OKRButton';
import { Enums } from '../../../config/enums';

export interface CompactStandaloneCardProps {}

const CompactStandaloneCard: React.FC<any> = (props: any) => {
	const {
		// okr,
		data,
		isLocked,
		currentUser,
		handleDateChange,
		openCalender,
		handleKeyboardButtonClick,
		durationCycleDetail,
		handleKREndOfMonthDateSelection,
		currentCycleEndDate,
	} = props;
	const okr = data.data;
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
							<OKRButton className='kebab-icon' icon={<KebabIcon />} />
						</Box>
					</Box>
					<Box className='card-toggle'>
						{/*<List className='card-key-result'>
						   <ListItem>
							   <Typography variant='body2'>
							      3 Key Results
							   </Typography>       
						   </ListItem>
						   <ListItem>
						   <IndividualSmallIcon />  <Typography variant='body2'>
							    5
							   </Typography>
						   </ListItem>
	                  </List>*/}
						{okr?.krStatusId === Enums.KR_STATUS_PENDING && (
							<Box className='action-message-wrap'>
								<Box className='action-message'>
									<InfoIcon />
									<Typography variant='body2'>Action Required</Typography>
								</Box>

								<Box className='orphen-action-btn'>
									<OKRButton className='button-accept' text={'Accept'} />
									<OKRButton className='button-decline' text={'Decline'} />
								</Box>
							</Box>
						)}
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default CompactStandaloneCard;
