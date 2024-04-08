import React from 'react';
import { Box, Chip, Collapse, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { RightArrowIcon } from '../../config/svg/CommonSvgIcon';
import '../../styles/pages/user-goals-listing/user-goals-listing.scss';

export const PerformanceGoals: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		<>
			{/* <Box className='okr-tab-panel'> */}
			<Box className='user-goal-listing-head pad-container'>
				<Box className='user-goal-listing-head-left'>
					<Typography variant='h2'>{t('goalsLabel')}</Typography>
					<Chip className='draft-chip' label={t('draft')} />
				</Box>
				<Box className='user-goal-listing-head-right'></Box>
			</Box>
			<Box className='pad-container'>
				<Box className='user-goals-listing-content'>
					<Box className='user-goals-list-panel'>
						<Box className='user-goals-list-panel-inner'>
							<Box className='user-goals-name-panel'>
								<List disablePadding>
									<ListItem className='user-goals-col1'>
										<Box className='user-goal-title'>
											<Typography>Company Values</Typography>
										</Box>
										<Box className='user-goals-actions'>
											<OKRButton
												className={`btn-blue-chip expand`}
												icon={<RightArrowIcon />}
												text={'1 Goals'}
												id={`kr-toggle-btn`}
											/>
										</Box>
									</ListItem>
								</List>
							</Box>
							<Collapse className='user-goal-collapse-panel' timeout='auto' unmountOnExit>
								<Box className='user-goal-list-inner'>
									<Box className='user-goal-name'>
										<Typography>Strive for Customer-Centric Service Excellence and Satisfaction Maximize</Typography>
									</Box>
									<Box className='user-goals-actions'></Box>
								</Box>
							</Collapse>
						</Box>
					</Box>
				</Box>
			</Box>
			{/* </Box> */}
		</>
	);
};
