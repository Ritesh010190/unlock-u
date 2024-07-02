import React, { useEffect, useState } from 'react';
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
	Tooltip,
	ListItemText,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../../Common/OKRButton';
import { NewFilterIcon } from '../../../../../config/svg/CommonSvgIcon';
import { DownArrowIcon, UpArrowIcon } from '../../../../../config/svg/ArrowSvg';
import { BorderCheckboxIcon, CheckedIcon } from '../../../../../config/svg/formElementIcons';

export const WorkflowReversalCycleFilter: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const { workflowReversalList } = props;

	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	const handleToggleFilter = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
	};

	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpenFilter(false);
	};

	return (
		<Box className='filter-list-dropdown'>
			<OKRButton
				className={`list-filter-btn ${openFilter ? 'active' : ''}`}
				icon={<NewFilterIcon />}
				text={
					<span className='filter-txt'>
						{t('filterLabel')}
						{openFilter ? <UpArrowIcon /> : <DownArrowIcon />}
					</span>
				}
				handleClick={handleToggleFilter}
				id='dashboard-filter-btn'
			/>
			<Popper
				className={`filter-list-popup`}
				open={openFilter}
				anchorEl={anchorEl}
				id='workflow-reversal-filter'
				placement={'bottom-end'}
				modifiers={{
					flip: {
						enabled: false,
					},
				}}
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<ClickAwayListener onClickAway={handleClose}>
							<Paper>
								<Box className='list-filter-wrap'>
									<Box className='list-filter-wrap-inner'>
										<List>
											{workflowReversalList &&
												workflowReversalList.length &&
												workflowReversalList.map((item: any, index: any) => {
													return (
														<>
															<ListItem key={item.performanceCycleId}>
																<FormControlLabel
																	control={
																		<Checkbox
																			icon={<BorderCheckboxIcon />}
																			checkedIcon={<CheckedIcon />}
																			//checked={filterCondition.days.includes(index + 1)}
																			value={index}
																			//onChange={(e) => handleFilterChanged(e, index + 1, 'days')}
																			color='primary'
																		/>
																	}
																	label={item.name}
																/>
															</ListItem>
														</>
													);
												})}
										</List>
									</Box>
									{/* <Box className='task-filter-actions'>
										<OKRButton
											className='apply-btn btn-primary'
											text={t('applyLabel')}
											handleClick={(e: any) => {
												handleClose(e);
												handleApplyFilterClick(e);
											}}
										/>
									</Box> */}
								</Box>
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Box>
	);
};
