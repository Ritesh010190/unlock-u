import React from 'react';
import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { BottomArrowIcon } from '../../../config/svg/CommonSvgIcon';

export const TeamListRightPanel: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [open, setOpen] = React.useState<Boolean>(false);
	const handleClickAway = () => {
		setOpen(false);
	};
	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};

	return (
		<Box className={'team-list-right-panel'}>
			<Box className={`ques-type-selection custom-type-dropdown-top ${open ? 'active' : ''}`}>
				<OKRButton
					className={'dropdown-button button-placeholder'}
					text={'team name'}
					icon={<BottomArrowIcon />}
					handleClick={() => handleClick()}
				></OKRButton>
				{open && (
					<ClickAwayListener onClickAway={handleClickAway}>
						<Box className='ques-type-dropdown'>
							<List component='div' disablePadding>
								<ListItem
									component='div'
									//className={'active'}
								>
									<Typography>Team Name</Typography>
								</ListItem>
							</List>
						</Box>
					</ClickAwayListener>
				)}
			</Box>
		</Box>
	);
};
