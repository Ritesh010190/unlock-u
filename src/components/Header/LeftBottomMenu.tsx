import React from 'react';
import { Badge, Box, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { FaqIcon, GlossaryIcon, HayHandIcon, OKRExamIcon, SupportIcon } from '../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { OpinionIcon, WhatsNewIcon } from '../../config/svg/DrawerSvg';
import { LeftMenuItem } from './LeftMenuItem';
import { useDispatch, useSelector } from 'react-redux';

export const LeftBottomMenu: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const { userVersion } = useSelector((state: any) => state?.commonReducer);
	return (
		<Box>
			<List className='left-menu-links' disablePadding>
				<ListItem className='help-support-link'>
					<LeftMenuItem
						btnIcon={<SupportIcon />}
						btnText={
							userVersion?.showTooltip ? (
								<Tooltip
									open={true}
									placement='right'
									arrow
									classes={{ popper: 'custom-tooltip-icon custom-tooltip-btn' }}
									title={
										userVersion?.showTooltip ? (
											<Box className='tooltip-text'>
												<HayHandIcon />
												<Typography dangerouslySetInnerHTML={{ __html: t('whatsNewTooltip') }}></Typography>
											</Box>
										) : (
											<></>
										)
									}
								>
									<Badge variant='dot' className='dot-bubble' overlap='circular'></Badge>
								</Tooltip>
							) : (
								<></>
							)
						}
						btnTooltip={t('helpSupportLabel')}
						btnId={'help-support-link'}
						children={
							<List className='left-sub-menu' disablePadding>
								<ListItem id='okr-exm-link'>
									<a href='https://unlockokr.com/okr-examples/' target='_blank' rel='noreferrer noopener'>
										<OKRExamIcon />
										<Typography variant='h5'>{t('okrExamples')}</Typography>
									</a>
								</ListItem>
								<ListItem id='faq-link'>
									<a href='https://unlockokr.com/faq/' target='_blank' rel='noreferrer noopener'>
										<FaqIcon />
										<Typography variant='h5'>{t('productFaqLabel')}</Typography>
									</a>
								</ListItem>
								<ListItem id='glossary-link'>
									<a href='https://unlockokr.com/glossary/' target='_blank' rel='noreferrer noopener'>
										<GlossaryIcon />
										<Typography variant='h5'>{t('glossary')}</Typography>
									</a>
								</ListItem>
								<ListItem id='whats-new'>
									<a rel='noreferrer' target='_blank' href={process.env.REACT_APP_WHATS_NEW}>
										<WhatsNewIcon />
										<Typography variant='h5'>
											{/* <Tooltip
												placement='bottom'
												arrow
												classes={{ popper: 'custom-tooltip-icon' }}
												title={
													<Box className='tooltip-text'>
														<HayHandIcon />
														<Typography dangerouslySetInnerHTML={{ __html: t('whatsNewTooltip') }}></Typography>
													</Box>
												}
											>
												<Badge variant='dot' className='dot-bubble' overlap='circular'></Badge>
											</Tooltip> */}
											{t('whatsNew')}
										</Typography>
									</a>
								</ListItem>
							</List>
						}
					/>
				</ListItem>
				<ListItem>
					<OKRButton
						id='improvements-link'
						icon={<OpinionIcon />}
						title={t('productFeedback')}
						tooltipPlacement={'right'}
					/>
				</ListItem>
			</List>
		</Box>
	);
};
