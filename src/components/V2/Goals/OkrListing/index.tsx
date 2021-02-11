import React, { Fragment, useState } from 'react';
import { Box, Button, Collapse, List, ListItem, Slider, Tooltip, Typography } from '@material-ui/core';
import { AddIconSvg, DragIndicator, EditIcon, InfoIcon } from '../../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import { LinkIcon } from '../../../../config/svg/CommonSvg';
import { OkrListingHead } from './OkrListHead';
import { OkrProgressBar } from './OkrProgressBar';
import DatePicker from '../../../Common/DatePicker';
import { DurationCycleDetailProps } from '../dataTypes';
import './style.scss';
import { SettingsIcon } from '../../../../config/svg/MyGoalSvg';
import { OkrFieldActions } from '../OkrFieldAction';

export const OkrListing: React.FC<any> = (props) => {
	const { durationCycleDetail } = props;
	const [openCard, setOpenCard] = useState<boolean>(false);
	const [openCalender, setOpenCalender] = useState<boolean>(false);
	const showCard = (_event: any) => {
		setOpenCard(!openCard);
	};

	const handleKREndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setOpenCalender(false);
	};
	const handleKeyboardButtonClick = (_event: React.ButtonHTMLAttributes<HTMLBaseElement>) => {
		setOpenCalender(true);
	};

	const handleDateChange = (date: any, _name: any) => {
		setOpenCalender(false);
	};

	const handleAddContrbutor = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
	};

	return (
		<Fragment>
			<OkrListingHead />
			<Box className='my-obj-listing'>
				<Box className='my-obj-listing-content'>
					<Box className='my-obj-listing-inner' onClick={showCard}>
						<List component='ul'>
							<ListItem className='okr-col1 okr-drag-wrap'>
								<Box className='okr-objective'>
									<DragIndicator />
									<Box>
										<Tooltip title='test data' arrow>
											<Typography variant='h4'>test data</Typography>
										</Tooltip>
									</Box>
								</Box>
								<Box className='okr-keys cardToggle'>
									<Button variant='contained' className='btn3 btn-collapsed' onClick={showCard}>
										<RightArrowIcon />
										O3 Keys Results(s)
									</Button>
									<OkrFieldActions />
								</Box>
							</ListItem>
							<ListItem className='okr-col2'>
								<Button className='add-btn2' onClick={handleAddContrbutor}>
									<AddIconSvg />
								</Button>
							</ListItem>
							<ListItem className='okr-col3'>
								<Box className='due-date'>
									<DatePicker
										value='Mar 31'
										handleDateChange={handleDateChange}
										name={''}
										showLabel={false}
										minDate={new Date()}
										maxDate={new Date()}
										error={''}
										helperText={''}
										format='MMM d'
										open={openCalender}
										handleKeyboardButtonClick={handleKeyboardButtonClick}
										disableToolbar={false}
										durationCycleDetail={durationCycleDetail}
										handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
										module='goal'
									/>
								</Box>
								<Typography variant='body2'>{`Cycle Q1, 2021`}</Typography>
							</ListItem>
							<ListItem className='okr-col4'>
								<OkrProgressBar />
							</ListItem>
						</List>
						<Collapse className='okr-keys-listing' in={openCard}>
							test
						</Collapse>
					</Box>
				</Box>

				<Box className='my-obj-listing-content kr-listing-content orphen-kr'>
					<Box className='my-obj-listing-inner'>
						<List component='ul'>
							<ListItem className='okr-col1 okr-drag-wrap'>
								<Box className='okr-objective'>
									<DragIndicator />
									<Box>
										<Tooltip title='test data' arrow>
											<Typography variant='h4'>test data</Typography>
										</Tooltip>
									</Box>
								</Box>
								<Box className='okr-keys cardToggle'>
									<Button variant='contained' className='btn3 btn3-gray btn-collapsed'>
										<LinkIcon />
										Keys Result
									</Button>
									<Box className='actionMessage'>
										<Tooltip title='action required' arrow>
											<InfoIcon />
										</Tooltip>
										<Typography variant='body2'>Action Required</Typography>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='okr-col2'>
								<Button className='add-btn2'>
									<AddIconSvg />
								</Button>
							</ListItem>
							<ListItem className='okr-col3'>
								<Box className='due-date'>
									<Box className='calender-date'>
										<DatePicker
											value='Mar 31'
											handleDateChange={handleDateChange}
											name={''}
											showLabel={false}
											minDate={new Date()}
											maxDate={new Date()}
											error={''}
											helperText={''}
											format='MMM d'
											open={openCalender}
											handleKeyboardButtonClick={handleKeyboardButtonClick}
											disableToolbar={false}
											durationCycleDetail={durationCycleDetail}
											handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
											module='goal'
										/>
									</Box>
								</Box>
								<Typography variant='body2'>{`Cycle Q1, 2021`}</Typography>
							</ListItem>
							<ListItem className='okr-col4'>
								<OkrProgressBar />
							</ListItem>
						</List>
						<Collapse className='okr-keys-listing'>test</Collapse>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};
