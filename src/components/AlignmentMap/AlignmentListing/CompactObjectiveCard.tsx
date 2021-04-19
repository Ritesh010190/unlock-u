import { Box, IconButton, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon, KebabIcon, ProfileIcon } from '../../../config/svg/CommonSvg';
import OKRFlag from '../../../images/okrFlag.svg';
import CircularProgress from '../CircularProgress';
import cardLink from '../../../images/cardLink.svg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OKRButton } from '../../Common/OKRButton';

export interface CompactObjectveCardProps { }

const CompactObjectveCard: React.SFC<CompactObjectveCardProps> = () => {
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
								<Tooltip title={'Description'} arrow>
									<Typography variant='h4' className='cardTitle'>
										Implement regular usage of OKRs by end of quarter to increase alignment
									</Typography>
								</Tooltip>
							</Box>
						</Box>
						<Box className='cardHeader-col2'>
							<Box className='progressChart'>
								<CircularProgress percentage={25} />
							</Box>
							<OKRButton className='kebab-icon' icon={<KebabIcon />} />
						</Box>
					</Box>
                    <Box className='card-toggle'>
                       <List className='card-key-result'>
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
					   </List>
						
						
					</Box>
					

				</Box>
			</Box>
		
		</React.Fragment>
	);
};

export default CompactObjectveCard;
