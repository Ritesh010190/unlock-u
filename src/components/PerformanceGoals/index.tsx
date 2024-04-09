import React, { useState } from 'react';
import { Box, Chip, Collapse, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { AttachmentIcon, RightArrowIcon } from '../../config/svg/CommonSvgIcon';
import '../../styles/pages/user-goals-listing/user-goals-listing.scss';
import { ConversationIcon } from '../../config/svg/CommonSvg';

export const PerformanceGoals: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [expanded, setExpanded] = useState(false);

	const handleExpandClick = () => {
		setExpanded(!expanded);
	};
	return (
		<>
			{/* <Box className='okr-tab-panel'> */}
			<Box className='user-goal-section-head pad-container'>
				<Box className='user-goal-section-head-left'>
					<Typography variant='h2'>{t('goalsLabel')}</Typography>
					<Chip className='draft-chip' label={t('draft')} />
					<Chip className='default-grey-chip' label={t('notSetLabel')} />
				</Box>
				<Box className='user-goal-section-head-right'></Box>
			</Box>
			<Box className='pad-container'>
				<Box className='user-goals-section-content'>
					<Box className='user-goals-section-list-panel'>
						<Box className='user-goals-section-list-panel-inner'>
							<Box className='user-goals-section-name-panel'>
								<List disablePadding>
									<ListItem className='user-goals-col1'>
										<Box className='user-goal-title'>
											<Typography variant='h4'>Company Values</Typography>
										</Box>
										<Box className='user-goals-section-actions'>
											<OKRButton
												className={`btn-blue-chip ${expanded ? 'expand' : 'collapse'}`}
												icon={<RightArrowIcon />}
												text={'1 Goals'}
												id={`goals-toggle-btn`}
												handleClick={handleExpandClick}
											/>
											<OKRButton title={t('categoryWeightage')} className='btn-oval-shape' text={'20%'} />
											<Box className='user-goals-sec-hvr-actions'>
												<OKRButton
													className={`attachments-btn`}
													icon={<AttachmentIcon />}
													title={t('attachmentsLabel')}
												/>
												<OKRButton
													className={`conversation-btn`}
													icon={<ConversationIcon />}
													title={t('conversationLabel')}
												/>
											</Box>
										</Box>
									</ListItem>
								</List>
							</Box>
							<Collapse in={expanded} className='user-goals-list-panel'>
								<Box className='user-goals-list-panel-inner'>
									<Box className='user-goal-name'>
										<Typography>Strive for Customer-Centric Service Excellence and Satisfaction Maximize</Typography>
									</Box>
									<Box className='user-goals-actions'>
										<OKRButton title={t('goalWeightage')} className='btn-oval-shape' text={'20%'} />
									</Box>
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
