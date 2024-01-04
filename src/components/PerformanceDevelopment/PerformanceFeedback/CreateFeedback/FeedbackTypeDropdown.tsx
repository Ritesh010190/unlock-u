import React, { useState } from 'react';
import { Box, ListItem, ListItemText, List, ClickAwayListener } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import { BottomArrowIcon } from '../../../../config/svg/CommonSvgIcon';

export const FeedbackTypeDropdown: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [open, setOpen] = useState<Boolean>(false);

	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};

	return (
		<Box className={`okr-team-dropdown feedback-type-dropdown  ${open ? 'active' : ''} `}>
			<OKRButton
				className={'dropdown-button'}
				disabled={false}
				icon={<BottomArrowIcon />}
				handleClick={handleClick}
				text={t('selectLabel')}
			/>
			{open && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='team-dropdown'>
						<Box className='team-dropdown-inner'>
							<Box className='dropdown-multi-list-sub-panel'>
								<List component='div' disablePadding>
									<ListItem
										component='div'
										className={'active'}
										onClick={() => {
											handleClickAway();
										}}
									>
										<ListItemText>Feedback Type 1</ListItemText>
									</ListItem>
									<ListItem component='div'>
										<ListItemText>Feedback Type 2</ListItemText>
									</ListItem>
									<ListItem component='div'>
										<ListItemText>Feedback Type 3</ListItemText>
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
