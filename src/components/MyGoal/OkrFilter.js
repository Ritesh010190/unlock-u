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
} from '@material-ui/core';
import { CancelIcon } from '../../config/svg/Action';
import { FilterIcon } from '../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';

export default function OkrFilter(props) {
	const { t } = useTranslation();
	const [openFilter, setOpenFilter] = useState(false);
	const [anchorEl, setAnchorEl] = React.useState(null);
	const anchorRef = useRef(null);

	const handleToggleFilter = (event) => {
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
	};

	const handleClose = (event) => {
		setAnchorEl(null);
		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setOpenFilter(false);
	};
	return (
		<Fragment>
			<Button onClick={handleToggleFilter} className='filter-btn' color='primary'>
				<FilterIcon />
			</Button>
			<div className='filter-chip'>
				<List>
					{props.filterCondition &&
						props.filterCondition.type &&
						props.filterCondition.type
							.filter((item) => item.checked)
							.map((item) => (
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
							.filter((item) => item.checked)
							.map((item) => (
								<ListItem key={`progressC${item.id}`}>
									<Typography>{item.statusName}</Typography>
									<Button className='cancel-btn' onClick={(e) => props.uncheckFilterCondition('score', item)}>
										<CancelIcon />
									</Button>
								</ListItem>
							))}

					{((props.filterCondition &&
						props.filterCondition.score &&
						props.filterCondition.score.filter((item) => item.checked).length > 0) ||
						(props.filterCondition &&
							props.filterCondition.type &&
							props.filterCondition.type.filter((item) => item.checked).length > 0)) && (
						<ListItem className='clear-all'>
							<Link onClick={() => props.clearAllFilter()}>Clear All</Link>
						</ListItem>
					)}
				</List>
			</div>
			<Popper
				className='okr-filter'
				open={openFilter}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'left',
				}}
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
												{props.filterCondition.type.map((item) => (
													<ListItem key={`typeChk${item.objectiveId}`}>
														<FormControlLabel
															control={
																<Checkbox
																	id={`type${item.objectiveId}`}
																	checked={item.checked ? true : false}
																	color='primary'
																	onClick={(e) => props.filterList(e, 'type', item)}
																/>
															}
															label={item.objectiveName}
														/>
													</ListItem>
												))}
											</List>
										</div>
									)}
									<div className='okr-progress-filter'>
										<Typography variant='body2'>{t('byProgressLabel')}:</Typography>
										<List>
											{props.filterCondition.score.map((item) => (
												<ListItem key={`progressChk${item.id}`} className={item.code}>
													<FormControlLabel
														control={
															<Checkbox
																id={`score${item.id}`}
																checked={item.checked}
																color='primary'
																onClick={(e) => props.filterList(e, 'score', item)}
															/>
														}
														label={item.statusName}
													/>
												</ListItem>
											))}
										</List>
									</div>
								</Fragment>
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
}
