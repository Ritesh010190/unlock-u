import React from 'react';
import { Box, Chip, Collapse, List, ListItem, Typography, Tooltip } from '@material-ui/core';
import { LinkIcon } from '../../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { OkrProgressBar } from '../../../OkrAction/OkrProgressBar';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { OkrPopperMenu } from '../../../OkrAction/OkrPopperMenu';
import { ListTooltip } from '../../../OkrAction/ListTooltip';
import _ from 'lodash';
import { useTranslation } from 'react-i18next';
import { OkrListingHead } from '../OkrListing/OkrListHead';

export const TeamOkrListing: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		<>
			<OkrListingHead />
			<Box className='my-obj-listing'>
				<Box className='my-obj-listing-content'>
					<Box className='my-obj-listing-inner'>
						<Box className='okr-head'>
							<List component='ul'>
								<ListItem className='okr-col1 okr-drag-wrap'>
									<Box className='okr-col1-left'>
										<Box className='okr-nature-type-tag'>
											<Typography className='aspirational'>{t('operationalLevel')}</Typography>
										</Box>

										<Box className='okr-objective'>
											<Box
												onClick={(e) => {
													e.stopPropagation();
												}}
											>
												<Box className='okr-after-edit'>
													<ListTooltip
														{...props}
														type={1}
														//okr={okr}
														objName={'test data' || ''}
													/>
												</Box>
											</Box>
										</Box>
										<Box className='okr-keys card-toggle'>
											<OKRButton
												className={'button-blue-kr expand'}
												icon={<RightArrowIcon />}
												text={`${t('keyResults')}`}
											/>

											<Box className='teams-chips'>
												<Tooltip title={'team name'} arrow>
													<Chip
														icon={
															<svg
																width='11'
																height='11'
																viewBox='0 0 11 11'
																fill='none'
																xmlns='http://www.w3.org/2000/svg'
															>
																<path
																	d='M6.71854 6.18852L4.52411 3.9941C4.35506 3.82488 4.08076 3.82488 3.91168 3.9941C3.74249 4.16315 3.74249 4.43745 3.91168 4.60652L6.10611 6.80094C6.19072 6.88555 6.30144 6.92784 6.41233 6.92784C6.52321 6.92784 6.63393 6.88555 6.71854 6.80094C6.88773 6.63187 6.88773 6.35757 6.71854 6.18852Z'
																	fill='#626262'
																	stroke='#626262'
																	strokeWidth='0.5'
																/>
																<path
																	d='M9.30956 5.10748L8.50042 4.2982C8.33967 4.13758 8.07932 4.13758 7.91856 4.2982C7.75779 4.45895 7.75779 4.71958 7.91856 4.8802L8.72769 5.68948C9.58252 6.54444 9.5817 7.94559 8.72769 8.81111C7.873 9.6658 6.47184 9.66512 5.60605 8.81111L4.79676 8.00198C4.63614 7.84123 4.37552 7.84123 4.21475 8.00198C4.05398 8.16275 4.05398 8.42321 4.21475 8.58385L5.02595 9.39504C5.61947 9.9806 6.39611 10.2736 7.1711 10.2736C7.94773 10.2736 8.72301 9.97936 9.31158 9.39106C10.4841 8.20251 10.4833 6.28108 9.30956 5.10748Z'
																	fill='#626262'
																	stroke='#626262'
																	strokeWidth='0.5'
																/>
																<path
																	d='M6.41524 2.2132L5.60405 1.40185C4.41579 0.229494 2.49423 0.230447 1.31857 1.40583C0.146083 2.59424 0.147035 4.51566 1.32063 5.68925L2.12992 6.49854C2.21017 6.57892 2.3155 6.6191 2.42085 6.6191C2.52605 6.6191 2.6314 6.57892 2.71178 6.4984C2.87253 6.33779 2.87253 6.07717 2.71178 5.91654L1.9025 5.10725C1.04768 4.25243 1.04849 2.85128 1.9025 1.98576C2.75745 1.13107 4.1586 1.13191 5.02413 1.98576L5.83341 2.79504C5.99418 2.95581 6.25451 2.95581 6.41528 2.79504C6.57601 2.63443 6.57601 2.37381 6.41524 2.2132Z'
																	fill='#626262'
																	stroke='#626262'
																	strokeWidth='0.5'
																/>
															</svg>
														}
														//label={okr.parentTeamDetail.teamName}
														//title={okr.parentTeamDetail.teamName}
														label={'test'}
													/>
												</Tooltip>
											</Box>
										</Box>
									</Box>
								</ListItem>
								<ListItem className='okr-col2'>user</ListItem>
								<ListItem className='okr-col3'>
									<Box className='date-settings'>
										<Box className='calender-date'>June30</Box>
										<Typography variant='body2'>{t('cycle')}</Typography>
									</Box>
								</ListItem>
								<ListItem className='okr-col4'>
									progress
									<Box>
										<OkrPopperMenu type={1} t={t} {...props} />
									</Box>
								</ListItem>
							</List>
						</Box>
						<Collapse className='okr-keys-listing'>
							<Box className={'my-obj-listing-content kr-listing-content orphen-kr-content'}>
								<Box className='my-obj-listing-inner'>
									<List component='ul'>
										<ListItem className='okr-col1 okr-drag-wrap'>
											<Box className='okr-col1-left'>
												<Box className='okr-objective'>
													<Box
														onClick={(e) => {
															e.stopPropagation();
														}}
													>
														<Box className='okr-after-edit'>
															<ListTooltip {...props} type={2} objName={'jjuj'} />
														</Box>
													</Box>
												</Box>
												<Box className='okr-keys card-toggle'>
													<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />
													<Box className='teams-chips'>
														<Tooltip title={'team name'} arrow>
															<Chip
																icon={
																	<svg
																		width='11'
																		height='11'
																		viewBox='0 0 11 11'
																		fill='none'
																		xmlns='http://www.w3.org/2000/svg'
																	>
																		<path
																			d='M6.71854 6.18852L4.52411 3.9941C4.35506 3.82488 4.08076 3.82488 3.91168 3.9941C3.74249 4.16315 3.74249 4.43745 3.91168 4.60652L6.10611 6.80094C6.19072 6.88555 6.30144 6.92784 6.41233 6.92784C6.52321 6.92784 6.63393 6.88555 6.71854 6.80094C6.88773 6.63187 6.88773 6.35757 6.71854 6.18852Z'
																			fill='#626262'
																			stroke='#626262'
																			strokeWidth='0.5'
																		/>
																		<path
																			d='M9.30956 5.10748L8.50042 4.2982C8.33967 4.13758 8.07932 4.13758 7.91856 4.2982C7.75779 4.45895 7.75779 4.71958 7.91856 4.8802L8.72769 5.68948C9.58252 6.54444 9.5817 7.94559 8.72769 8.81111C7.873 9.6658 6.47184 9.66512 5.60605 8.81111L4.79676 8.00198C4.63614 7.84123 4.37552 7.84123 4.21475 8.00198C4.05398 8.16275 4.05398 8.42321 4.21475 8.58385L5.02595 9.39504C5.61947 9.9806 6.39611 10.2736 7.1711 10.2736C7.94773 10.2736 8.72301 9.97936 9.31158 9.39106C10.4841 8.20251 10.4833 6.28108 9.30956 5.10748Z'
																			fill='#626262'
																			stroke='#626262'
																			strokeWidth='0.5'
																		/>
																		<path
																			d='M6.41524 2.2132L5.60405 1.40185C4.41579 0.229494 2.49423 0.230447 1.31857 1.40583C0.146083 2.59424 0.147035 4.51566 1.32063 5.68925L2.12992 6.49854C2.21017 6.57892 2.3155 6.6191 2.42085 6.6191C2.52605 6.6191 2.6314 6.57892 2.71178 6.4984C2.87253 6.33779 2.87253 6.07717 2.71178 5.91654L1.9025 5.10725C1.04768 4.25243 1.04849 2.85128 1.9025 1.98576C2.75745 1.13107 4.1586 1.13191 5.02413 1.98576L5.83341 2.79504C5.99418 2.95581 6.25451 2.95581 6.41528 2.79504C6.57601 2.63443 6.57601 2.37381 6.41524 2.2132Z'
																			fill='#626262'
																			stroke='#626262'
																			strokeWidth='0.5'
																		/>
																	</svg>
																}
																//label={kr.parentTeamDetail.teamName}
																//title={okr.parentTeamDetail.teamName}
																label={'test'}
															/>
														</Tooltip>
													</Box>
												</Box>
											</Box>
										</ListItem>
										<ListItem className='okr-col2'>user</ListItem>
										<ListItem className='okr-col3'>
											<Box className='date-settings'>
												<Box className='calender-date'>June 30</Box>
												<Typography variant='body2'>{`${t('cycle')}`}</Typography>
											</Box>
										</ListItem>
										<ListItem className='okr-col4'>
											progress
											<OkrPopperMenu type={4} t={t} KRType={'WithParent'} {...props} />
										</ListItem>
									</List>
								</Box>
							</Box>
						</Collapse>
					</Box>
				</Box>
			</Box>
		</>
	);
};
