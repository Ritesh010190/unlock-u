import React, { useState, useEffect } from 'react';
import { Box, List, ListItem, ListItemText } from '@material-ui/core';
import ClickAwayListener from '@material-ui/core/ClickAwayListener';
import { OKRButton } from '../../../../../Common/OKRButton';
import { BottomArrowIcon } from '../../../../../../config/svg/CommonSvgIcon';

export const KpiCategoryNameDropdown: React.FC<any> = (props: any) => {
	const { fetchKpiCategories, categories } = props;
	const [open, setOpen] = useState<boolean>(false);

	const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

	// Fetch categories from API
	useEffect(() => {
		fetchKpiCategories();
	}, [categories]);

	const handleClick = () => {
		setOpen((prev) => !prev);
	};

	const handleClickAway = () => {
		setOpen(false);
	};

	const handleCategorySelect = (category: string) => {
		setSelectedCategory(category);
		handleClickAway();
	};

	return (
		<Box className={`okr-team-dropdown kpi-category-dropdown ${open ? 'active' : ''}`}>
			<OKRButton
				className={`dropdown-button ${selectedCategory ? 'selected-btn' : ''}`}
				icon={<BottomArrowIcon />}
				handleClick={handleClick}
				text={selectedCategory || 'Select KPI Category'}
			/>
			{open && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='team-dropdown'>
						<Box className='team-dropdown-inner'>
							<Box className='dropdown-multi-list-sub-panel'>
								<List component='div' disablePadding>
									{categories.map((category: any, index: any) => (
										<ListItem key={index} component='div' onClick={() => handleCategorySelect(category?.name)}>
											<ListItemText primary={category?.name} />
										</ListItem>
									))}
								</List>
							</Box>
						</Box>
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
