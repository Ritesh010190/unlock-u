import { Box, IconButton, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon, KebabIcon, ProfileIcon } from '../../../config/svg/CommonSvg';
import OKRFlag from '../../../images/okrFlag.svg';
import CircularProgress from '../CircularProgress';
import cardLink from '../../../images/cardLink.svg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OKRButton } from '../../Common/OKRButton';
import { getOkrProgressDetails } from '../../../config/utils';
import { OkrPopperMenu } from '../../V2/Goals/OkrPopperMenu';

export interface CompactObjectveCardProps {}

const CompactObjectveCard: React.FC<any> = (props: any) => {
	const {
		t,
		currentUser,
		data,
		handleDeleteOkr,
		setOpenDrawer,
	} = props;
	const okr = data.data;	
	const getProgessPercentage = (kr: any) => {
		const { color } = getOkrProgressDetails({
			value: kr.krScore,
			dueDate: kr.krDueDate,
		});

		return (
			<Typography className='kr-percentage' style={{ color: color }}>
				{kr?.krScore}%
			</Typography>
		);
	};
	return (
		<React.Fragment>
			<Box className='alignment-card compact-view'>
				<Box className='objective-section'>
					<Box className='cardHeader'>
						<IconButton className='connect-icon'>
							<IndividualSmallIcon />
						</IconButton>
						<IconButton className='connect-icon connect-icon-arrow'>
							<RightArrowIcon />
						</IconButton>

						<Box className='cardHeader-col1'>
							<Box className='cardFlag'>
								<img src={OKRFlag} />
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
								okr={okr}
								type={1}
								t={t}
								currentUser={currentUser}
								handleDeleteOkr={handleDeleteOkr}
								{...props}
							/>
						</Box>
					</Box>
					<Box className='card-toggle'>
						<List className='card-key-result'>
							<ListItem>
								<Typography variant='body2'>{okr.okrViewKeyResults.length} Key Results</Typography>
							</ListItem>
							<ListItem>
								<IndividualSmallIcon /> <Typography variant='body2'>{okr.okrViewContributors.length}</Typography>
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default CompactObjectveCard;
