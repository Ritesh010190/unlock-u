import { Box, IconButton, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon } from '../../../config/svg/CommonSvg';
import OKRFlag from '../../../images/okrFlag.svg';
import CircularProgress from '../../OkrAction/CircularProgress';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';

export interface CompactObjectveCardProps {}

const CompactObjectveCard: React.FC<any> = (props: any) => {
	const { t, currentUser, data, handleDeleteOkr } = props;
	const okr = data.data;
	return (
		<React.Fragment>
			<Box className='alignment-card compact-view'>
				<Box className='objective-section'>
					<Box className='cardHeader'>
						{okr?.isContributorExist === true && (
							<IconButton className='connect-icon connect-icon-first'>
								<IndividualSmallIcon />
							</IconButton>
						)}
						{okr?.isSourceExist === true ||
							(okr?.teamName !== '' && (
								<IconButton className='connect-icon connect-icon-arrow'>
									<RightArrowIcon />
								</IconButton>
							))}

						<Box className='cardHeader-col1'>
							<Box className='cardFlag'>
								<img src={OKRFlag} alt='Okr flag' />
							</Box>
							<Box className='okr-after-edit'>
								{okr?.name.length > 70 ? (
									<Tooltip arrow title={okr?.name}>
										<Typography variant='h4' className='cardTitle'>
											{okr?.name.substring(0, 70)}...
										</Typography>
									</Tooltip>
								) : (
									<Typography variant='h4' className='cardTitle'>
										{okr?.name}
									</Typography>
								)}
							</Box>
						</Box>
						<Box className='cardHeader-col2'>
							<Box className='progressChart'>
								<CircularProgress percentage={okr?.score} score={okr.score} dueDate={okr.dueDate} />
							</Box>
							<OkrPopperMenu
								poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
								okr={okr}
								type={1}
								t={t}
								currentUser={currentUser}
								handleDeleteOkr={handleDeleteOkr}
								{...props}
								poperPlacement={'bottom-start'}
								poperContainer={false}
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
