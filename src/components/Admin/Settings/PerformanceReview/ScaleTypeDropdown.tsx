import React, { useState, useEffect } from 'react';
import { Box, Typography, Link, ListItem, ListItemText, List } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import { BottomArrowIcon, RadioTypeIcon, StarTypeIcon, SliderIcon } from '../../../../config/svg/CommonSvgIcon';
import ClickAwayListener from '@material-ui/core/ClickAwayListener';

export const ScaleTypeDropdown: React.FC<any> = (props: any) => {
	const { customScaleDetails, handleScaleTypeChange } = props;
	const { t } = useTranslation();
	const [open, setOpen] = useState<Boolean>(false);

	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};

	return (
		<Box className={`okr-team-dropdown scale-type-dropdown  ${open ? 'active' : ''} `}>
			<OKRButton
				className={'dropdown-button'}
				icon={<BottomArrowIcon />}
				handleClick={handleClick}
				text={customScaleDetails?.scaleType || t('selectQuestionType')}
			/>
			{open && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='team-dropdown'>
						<Box className='team-dropdown-inner'>
							<Box className='dropdown-multi-list-sub-panel'>
								<List component='div' disablePadding>
									<ListItem
										component='div'
										className={customScaleDetails?.scaleTypeId === 1 ? 'active' : ''}
										onClick={() => {
											handleScaleTypeChange(1, t('starRating'));
											handleClickAway();
										}}
									>
										<StarTypeIcon />
										<ListItemText>{t('starRating')}</ListItemText>
									</ListItem>
									<ListItem
										component='div'
										className={customScaleDetails?.scaleTypeId === 2 ? 'active' : ''}
										onClick={() => {
											handleScaleTypeChange(2, t('multipleChoice'));
											handleClickAway();
										}}
									>
										<RadioTypeIcon />
										<ListItemText>{t('multipleChoice')}</ListItemText>
									</ListItem>
									<ListItem
										component='div'
										className={customScaleDetails?.scaleTypeId === 3 ? 'active' : ''}
										onClick={() => {
											handleScaleTypeChange(3, t('slider'));
											handleClickAway();
										}}
									>
										<SliderIcon />
										<ListItemText>{t('slider')}</ListItemText>
									</ListItem>
								</List>
							</Box>
						</Box>
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
