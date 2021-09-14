import { Box, List, ListItem, Typography, Avatar } from '@material-ui/core';
import * as React from 'react';
import { OKRButton } from './OKRButton';
import _ from 'lodash';
import { getMonthDate } from '../../config/utils';
import { SortIcon } from '../../config/svg/CommonSvg';

export const VirtualAlignment: React.FC<any> = (props) => {
	const { virtualAlignmentList, t, okr, sortVirtualAlignmentList, sortingColumn, sortOrder } = props;

	return (
		<Box className='okr-drawer-content virtualAlignment'>
			<Box className='okr-drawer-content-inner'>
				<Box className='objectiveName'>
					<Typography>{virtualAlignmentList.objectiveName}</Typography>
					<Box className='tags'>
						<OKRButton className='button-gray-kr' text={virtualAlignmentList.dueCycle} />
						<OKRButton className='button-gray-kr' text={virtualAlignmentList?.teamName} />
					</Box>
				</Box>

				<Box className='alignmentListWrapper'>
					<Box className='tableHeader user-listing-head'>
						<List component='ul'>
							<ListItem className='user-col4'>
								<Typography
									variant='body2'
									className={sortingColumn === 'firstName' ? `sortTitle ${sortOrder}` : 'sortTitle asc'}
									onClick={(e) => sortVirtualAlignmentList(e, 'firstName')}
								>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('nameLabel')}</span> <SortIcon />
									</span>
								</Typography>
							</ListItem>
							<ListItem className='user-col6'>
								<Typography
									variant='body2'
									className={sortingColumn === 'objectiveName' ? `sortTitle ${sortOrder}` : 'sortTitle asc'}
									onClick={(e) => sortVirtualAlignmentList(e, 'objectiveName')}
								>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('Objective')}</span> <SortIcon />
									</span>
								</Typography>
							</ListItem>
							<ListItem className='user-col2'>
								<Typography
									variant='body2'
									className={sortingColumn === 'dueDate' ? `sortTitle ${sortOrder}` : 'sortTitle asc'}
									onClick={(e) => sortVirtualAlignmentList(e, 'dueDate')}
								>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('dueDate')}</span> <SortIcon />
									</span>
								</Typography>
							</ListItem>
						</List>
					</Box>
					<Box className='alignmentList user-listing-area'>
						{virtualAlignmentList?.virtualDetails?.length &&
							virtualAlignmentList.virtualDetails.map((item: any, index: number) => (
								<Box className='virtualAlignmentList user-listing-content'>
									<List component='ul'>
										<ListItem className='user-col4'>
											<div className='user-details'>
												{/* {item.imagePath && */}
												<Avatar src={item.imagePath} />
												{/* } */}
												<div className='user-details-content'>
													<Typography variant='h4'>
														{item.firstName} {item.lastName}
													</Typography>
													<Typography variant='body2'>{item.designation}</Typography>
												</div>
											</div>
										</ListItem>
										<ListItem className='user-col6'>{item.objectiveName}</ListItem>
										<ListItem className='user-col2'>
											<div>
												<div className='calender-date'>{getMonthDate(item.dueDate)}</div>
												<Typography variant='body2'>{item.dueCycle ? `Cycle: ${item.dueCycle}` : ''}</Typography>
											</div>
										</ListItem>
									</List>
								</Box>
							))}
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
