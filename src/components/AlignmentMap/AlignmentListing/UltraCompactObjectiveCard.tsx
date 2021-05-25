import { Box, IconButton, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon } from '../../../config/svg/CommonSvg';
import OKRFlag from '../../../images/okrFlag.svg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { getOkrProgressDetails } from '../../../config/utils';

export interface UltraCompactObjectiveCardProps {}

const UltraCompactObjectiveCard: React.FC<any> = (props: any) => {
	const { t, currentUser, data, handleDeleteOkr } = props;
	const okr = data.data;
	const { color } = getOkrProgressDetails({
		value: okr.score || okr.krScore,
		dueDate: okr.dueDate || okr.krDueDate,
	});
	return (
		<React.Fragment>
			<Box className='alignment-card ultra-compact-view'>
				<Box className='objective-section'>
					<Box className='cardHeader'>
						{okr?.isContributorExist === true && (
							<IconButton className='connect-icon connect-icon-first'>
								<IndividualSmallIcon />
							</IconButton>
						)}
						{okr?.parent !== '' && (
							<IconButton className='connect-icon connect-icon-arrow'>
								<RightArrowIcon />
							</IconButton>
						)}

						<Box className='cardHeader-col1'>
							<Box className='cardFlag'>
								<img src={OKRFlag} alt='Okr flag' />
							</Box>
							<Box className='okr-after-edit'>
								{okr?.name.length > 17 ? (
									<Tooltip arrow title={okr?.name}>
										<Typography variant='h4' className='cardTitle'>
											{okr?.name.substring(0, 17)}...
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
								handleDeleteOkr={handleDeleteOkr}
								{...props}
								poperPlacement={'bottom-start'}
								poperContainer={false}
							/>
						</Box>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default UltraCompactObjectiveCard;
