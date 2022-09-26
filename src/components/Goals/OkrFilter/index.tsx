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
	Switch,
	Box,
} from '@material-ui/core';
import { CancelIcon } from '../../../config/svg/Action';
import { FilterIcon } from '../../../config/svg/CommonSvg';
import { BorderCheckboxIcon, CheckedIcon } from '../../../config/svg/formElementIcons';

export const GoalOkrFilter: React.FC<any> = (props) => {
	const { t } = props;
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const anchorRef = useRef(null);
	const [viewName, setviewName] = useState('okrView');

	const handleToggleFilter = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
	};

	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpenFilter(false);
	};

	return (
		<Fragment>
			<Button onClick={handleToggleFilter} className='btn-circle-white' color='primary' id='okr-filter-btn'>
				<FilterIcon />
			</Button>
			<div className='filter-chip'>
				<List>
					{props.filterCondition &&
						props.filterCondition.type &&
						props.filterCondition.type
							.filter((item: any) => item.checked)
							.map((item: any) => (
								<ListItem key={`typeC${item.id}`}>
									<Typography>{item.objectiveName}</Typography>
									<Button className='cancel-btn' onClick={(e) => props.uncheckFilterCondition('type', item)}>
										<CancelIcon />
									</Button>
								</ListItem>
							))}
					{props.filterCondition &&
						props.filterCondition.score &&
						props.filterCondition.score
							.filter((item: any) => item.checked)
							.map((item: any) => (
								<ListItem key={`progressC${item.id}`}>
									<Typography>{item.statusName}</Typography>
									<Button className='cancel-btn' onClick={(e) => props.uncheckFilterCondition('score', item)}>
										<CancelIcon />
									</Button>
								</ListItem>
							))}

					{((props.filterCondition &&
						props.filterCondition.score &&
						props.filterCondition.score.filter((item: any) => item.checked).length > 0) ||
						(props.filterCondition &&
							props.filterCondition.type &&
							props.filterCondition.type.filter((item: any) => item.checked).length > 0)) && (
						<ListItem className='clear-all'>
							<Link onClick={() => props.clearAllFilter()}>{t('clearAll')}</Link>
						</ListItem>
					)}
				</List>
			</div>
			<Popper
				className='okr-filter alignmentmap-filter-list'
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
									{props.filterCondition.type && props.filterCondition.type.length > 0 && (
										<div className='okr-type-filter'>
											<Typography variant='body2'>{t('byTypeLabel')}:</Typography>
											<List>
												{props.okrMasterData.okrTypes.map((item: any) => (
													<ListItem key={`typeChk${item.id}`}>
														<FormControlLabel
															control={
																<Checkbox
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	id={`type${item.id}`}
																	checked={item.checked ? true : false}
																	color='primary'
																	onClick={(e) => props.filterList(e, 'type', item)}
																/>
															}
															label={item.statusName}
														/>
													</ListItem>
												))}
											</List>
										</div>
									)}
									<div className='okr-progress-filter'>
										<Typography variant='body2'>{t('byProgressLabel')}:</Typography>
										<List>
											{props.filterCondition.score.map((item: any) => (
												<ListItem key={`progressChk${item.id}`} className={item.code}>
													<FormControlLabel
														control={
															<Checkbox
																icon={<BorderCheckboxIcon />}
																checkedIcon={<CheckedIcon />}
																id={`score${item.id}`}
																checked={item.checked}
																color='primary'
																onClick={(e) => props.filterList(e, 'score', item)}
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
										{/* {Show this option only for okr view} */}
										{viewName && viewName === 'okrView' && (
											<Box className='private-public-filter'>
												<List>
													<ListItem>
														<Typography variant='body2'>{t('viewPrivateOkrs')}</Typography>
														<Switch name='checkedB' checked={true} onChange={(e) => props.filterList(e, 'score', {})} />
													</ListItem>
												</List>
											</Box>
										)}
									</div>
								</Fragment>
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
