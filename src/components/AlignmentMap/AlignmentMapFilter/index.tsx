import React, { Fragment, useState, useRef, useEffect } from 'react';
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
	console.log(props.okrMasterData)
	const { t, listOkrStatusResult, addAlignmentFilter, alignmentFilterData, tabButtonFilter, okrMasterData } = props;
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const anchorRef = useRef(null);
	// const [selectedFilters, setSelectedFilters] = useState<any>({});
	const [selectArrayId, setSelectArrayId] = useState<any>([]);
	const [filter, setFilter] = useState<boolean>(false);
	const [filterApplied, setfilterApplied] = useState<boolean>(false);
	const [filterObjs, setFilterObjs] = useState<any>([]);

	const handleToggleFilter = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
	};

	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpenFilter(false);
	};

	const handleFilterChanged = (e: any, obj: any, index: number) => {
		const { name, value, id, checked } = e.target;
		let newItem = [...selectArrayId];
		let item = newItem.indexOf(obj.id);

		if (newItem.includes(obj.id)) {
			newItem.splice(item, 1);
			setSelectArrayId(newItem);
		} else {
			newItem.push(obj.id);
			setSelectArrayId(newItem);
		}

		// setSelectedFilters((prevState: any) => ({
		// 	...prevState,
		// 	[name]: checked,
		// }));

		let filters = [...filterObjs];
		filters[index].isChecked = checked;
		setFilterObjs(filters);
		setFilter(true);
		let filtersItems = filterObjs.filter((item: any) => item.isChecked);
		if (filtersItems.length > 0) {
			setfilterApplied(true);
		} else {
			setfilterApplied(false);
		}
		// addAlignmentFilter([value]);
	};

	const clearFilter = () => {
		let filters = [...filterObjs];
		filters.map((item: any) => (item.isChecked = false));
		setFilterObjs(filters);
		setfilterApplied(false);
	};

	const handleCloseChip = (id: number) => {
		let dataFilters = [...filterObjs];
		let removedChip = dataFilters.map((item: any) => {
			if (item.id === id) {
				item.isChecked = false;
			}
			return item;
		});
		let findFilter = dataFilters.filter((item: any) => item.isChecked);
		if (!findFilter.length) {
			setfilterApplied(false);
		}
		setFilterObjs(removedChip);
	};

	useEffect(() => {
		const copy = filterObjs.filter((item: any) => item.isChecked);
		addAlignmentFilter(copy);
	}, [filterObjs]);

	useEffect(() => {
		if (listOkrStatusResult && listOkrStatusResult.okrStatusDetails) {
			setFilterObjs(listOkrStatusResult.okrStatusDetails);
		}
	}, [listOkrStatusResult]);

	useEffect(() => {
		if (!alignmentFilterData.length && filterApplied) {
			clearFilter();
		}
	}, [alignmentFilterData]);

	return (
		<Fragment>
			<Button onClick={handleToggleFilter} className='filter-btn' color='primary'>
				<FilterIcon />
			</Button>
			<Box className='filter-chip'>
				<List>
					{filter &&
						alignmentFilterData &&
						alignmentFilterData.length > 0 &&
						alignmentFilterData.slice(0, 2).map((item: any, index: any) => (
							<Fragment>
								{item.isChecked && (
									<ListItem key={index}>
										<Typography variant='body2'>{item.statusName}</Typography>
										<Button className='cancel-btn' onClick={() => handleCloseChip(item.id)}>
											<CancelIcon />
										</Button>
									</ListItem>
								)}
							</Fragment>
						))}

					{filterApplied && (
						<>
							{alignmentFilterData.length > 2 && (
								<ListItem className='more-filter-count'>
									<Typography variant='body2'>+{alignmentFilterData.length - 2}</Typography>
								</ListItem>
							)}
							<ListItem className='clear-all'>
								<Link onClick={clearFilter}>Clear All</Link>
							</ListItem>
						</>
					)}
				</List>
			</Box>
			<Popper
				className='okr-filter alignmentmap-filter-list'
				open={openFilter}
				anchorEl={anchorEl}
				id='filtersPopper'
				placement='bottom-start'
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<ClickAwayListener onClickAway={handleClose}>
							<Paper>
								<Fragment>
									{/* {Show these option only for okr view} */}
									{tabButtonFilter && tabButtonFilter === 'okrView' &&
										<>
											<Box className='okr-type-filter'>
												<Typography variant='body2'>By Type:</Typography>
												<List>
													{okrMasterData && okrMasterData.okrTypes && okrMasterData.okrTypes.length > 0 &&
														okrMasterData.okrTypes.map((item: any, index: number) => (
															<ListItem>
																<FormControlLabel
																	control={
																		<Checkbox
																			checked={item.isChecked}
																			value={item.id}
																			onChange={(e) => handleFilterChanged(e, item, index)}
																			name={item.code}
																			id={item.id}
																			color='primary' />
																	}
																	label={'Not Started'}
																/>
																<Typography className='color-circle not-started-circle'></Typography>
															</ListItem>
														))
													}

													{/* <ListItem>
														<FormControlLabel control={
															<Checkbox
																id={`score`}
																color='primary'
																onChange={(e) => handleFilterChanged(e, 'item', 1)}
																checked={true} />}
															label={'At Risk'} />
														<Typography className='color-circle at-risk-circle'></Typography>
													</ListItem>
													<ListItem>
														<FormControlLabel control={
															<Checkbox
																id={`score`}
																color='primary'
																onChange={(e) => handleFilterChanged(e, 'item', 1)}
																checked={true} />
														} label={'In Progress'} />
														<Typography className='color-circle in-progress-circle'></Typography>
													</ListItem>
													<ListItem>
														<FormControlLabel control={
															<Checkbox
																id={`score`}
																color='primary'
																onChange={(e) => handleFilterChanged(e, 'item', 1)}
																checked={true} />}
															label={'On Track'} />
														<Typography className='color-circle on-track-circle'></Typography>
													</ListItem> */}
												</List>
											</Box>
										</>
									}

									{/* <Box className='okr-type-filter'> */}
									<Box className='okr-progress-filter'>
										<Typography variant='body2'>By Progress:</Typography>
										<List>
											{openFilter &&
												filterObjs &&
												filterObjs.length > 0 &&
												filterObjs.map((item: any, index: number) => (
													// <ListItem key={index}>
													// 	<FormControlLabel
													// 		control={
													// 			<Checkbox
													// 				checked={item.isChecked}
													// 				value={item.id}
													// 				onChange={(e) => handleFilterChanged(e, item, index)}
													// 				name={item.code}
													// 				id={item.id}
													// 				color='primary'
													// 			/>
													// 		}
													// 		label={item.statusName}
													// 	/>
													// </ListItem>

													<ListItem key={index}>
														<FormControlLabel
															control={
																<Checkbox
																	checked={item.isChecked}
																	value={item.id}
																	onChange={(e) => handleFilterChanged(e, item, index)}
																	name={item.code}
																	id={item.id}
																	color='primary'
																/>
															}
															label={item.statusName}
														/>
														<Typography
															className='color-circle'
															style={{ backgroundColor: `#${item.color}` }}
														></Typography>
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

									{/* {Show these option only for okr view} */}
									{tabButtonFilter && tabButtonFilter === 'okrView' &&
										<Box className='private-public-filter'>
											<List>
												<ListItem>
													<Typography variant='body2'>View Private OKRs</Typography>
													<Switch name='checkedB' />
												</ListItem>
											</List>
										</Box>
									}

								</Fragment>
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
