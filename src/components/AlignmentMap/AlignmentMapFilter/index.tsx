import React, { Fragment, useState, useRef } from 'react';
import {
	Popper,
	Grow,
	Typography,
	List,
	ListItem,
	Checkbox,
	Paper,
	ClickAwayListener,
	FormControlLabel,
	Button,
	Link,
	Box,
	Switch,
} from '@material-ui/core';
import './style.scss';
import { CancelIcon } from '../../../config/svg/Action';
import { FilterIcon } from '../../../config/svg/CommonSvg';

export const AlignmentMapFilter: React.FC<any> = (props) => {
	const { t, listOkrStatusResult, handleFilterChanged, addAlignmentFilter } = props;
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const anchorRef = useRef(null);

	const handleToggleFilter = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
	};

	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpenFilter(false);
	};

	const onChangeFilter = (e: any, value: any) => {
		const { target } = e;
		console.log(target.checked, value);
		addAlignmentFilter([value]);
	};

	return (
		<Fragment>
			<Button onClick={handleToggleFilter} className='filter-btn' color='primary'>
				<FilterIcon />
			</Button>
			<Box className='filter-chip'>
				<List>
					<ListItem key={`typeC`}>
						<Typography variant='body2'>{'Assigned'}</Typography>
						<Button className='cancel-btn'>
							<CancelIcon />
						</Button>
					</ListItem>
					<ListItem key={`progressC`}>
						<Typography variant='body2'>{'In Progress'}</Typography>
						<Button className='cancel-btn'>
							<CancelIcon />
						</Button>
					</ListItem>
					<ListItem className='more-filter-count'>
						<Typography variant='body2'>+1</Typography>
					</ListItem>
					<ListItem className='clear-all'>
						<Link>Clear All</Link>
					</ListItem>
				</List>
			</Box>
			<Popper
				className='alignmentmap-filter-list'
				open={openFilter}
				anchorEl={anchorEl}
				transition
				placement='bottom-start'
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<ClickAwayListener onClickAway={handleClose}>
							<Paper>
								<Fragment>
									<Box className='okr-type-filter'>
										<Typography variant='body2'>By Type:</Typography>
										<List>
											{listOkrStatusResult &&
												listOkrStatusResult.okrStatusDetails &&
												listOkrStatusResult.okrStatusDetails.length > 0 &&
												listOkrStatusResult.okrStatusDetails.map((item: any, index: number) => (
													<ListItem key={index}>
														<FormControlLabel
															control={
																<Checkbox onChange={(e) => onChangeFilter(e, item.id)} id={item.id} color='primary' />
															}
															label={item.statusName}
														/>
													</ListItem>
												))}
										</List>
										{/* <List>
											<ListItem key={`typeChk`}>
												<FormControlLabel control={<Checkbox id={`type`} color='primary' />} label={'Assigned'} />
											</ListItem>
											<ListItem key={`typeChk`}>
												<FormControlLabel control={<Checkbox id={`type`} color='primary' />} label={'Aligned'} />
											</ListItem>
											<ListItem key={`typeChk`}>
												<FormControlLabel control={<Checkbox id={`type`} color='primary' />} label={'Standalone'} />
											</ListItem>
											<ListItem key={`typeChk`}>
												<FormControlLabel control={<Checkbox id={`type`} color='primary' />} label={'Individual'} />
											</ListItem>
										</List> */}
									</Box>

									{/* Below filter are commennted for now */}

									{/* <Box className='okr-progress-filter'>
										<Typography variant='body2'>By Progress:</Typography>
										<List>
											<ListItem>
												<FormControlLabel
													control={
														<Checkbox id={`score`} color='primary' onChange={(e) => onChangeFilter(e, 'inprogress')} />
													}
													label={'Not Started'}
												/>
												<Typography className='color-circle not-started-circle'></Typography>
											</ListItem>
											<ListItem>
												<FormControlLabel control={<Checkbox id={`score`} color='primary' />} label={'At Risk'} />
												<Typography className='color-circle at-risk-circle'></Typography>
											</ListItem>
											<ListItem>
												<FormControlLabel control={<Checkbox id={`score`} color='primary' />} label={'In Progress'} />
												<Typography className='color-circle in-progress-circle'></Typography>
											</ListItem>
											<ListItem>
												<FormControlLabel control={<Checkbox id={`score`} color='primary' />} label={'On Track'} />
												<Typography className='color-circle on-track-circle'></Typography>
											</ListItem>
										</List>
									</Box>
									<Box className='private-public-filter'>
										<List>
											<ListItem>
												<Typography variant='body2'>View Private OKRs</Typography>
												<Switch name='checkedB' />
											</ListItem>
										</List>
									</Box> */}
								</Fragment>
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
