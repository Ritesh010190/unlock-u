import * as React from 'react';
import { useTranslation } from 'react-i18next';
import {
	Paper,
	Popper,
	Grow,
	ClickAwayListener,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
} from '@material-ui/core';
import { AlignObjectiveIcon, SetGoalIcon } from '../../../config/svg/MyGoalSvg';
import { PageHeaderProps } from './dataTypes';

export const GoalsActionItem: React.FC<PageHeaderProps> = (props) => {
	const { open, anchorEl, closePopup, showAddGoalForm, setShowAlignGoal, scrollTo } = props;
	const { t } = useTranslation();

	return (
		<Popper className='my-goal-actions' open={open || false} anchorEl={anchorEl} placement={'bottom-end'} transition>
			{({ TransitionProps }) => (
				<Grow {...TransitionProps}>
					<Paper>
						{/* <GoalsActionItem closePopup={closePopup} {...props} showAddGoalForm={showAddGoalForm} /> */}
						<ClickAwayListener onClickAway={() => closePopup()}>
							<List>
								<ListItem
									className='align-to-colleague'
									onClick={(e) => {
										closePopup();
										showAddGoalForm(false);
										setShowAlignGoal(true);
									}}
								>
									<ListItemAvatar>
										<AlignObjectiveIcon />
									</ListItemAvatar>
									<ListItemText primary={t('contributeToColleague')} />
								</ListItem>
								<ListItem
									className='set-new-goal'
									onClick={(e) => {
										closePopup();
										showAddGoalForm(true);
										scrollTo();
									}}
								>
									<ListItemAvatar>
										<SetGoalIcon />
									</ListItemAvatar>
									<ListItemText primary={t('createGoalLabel')} />
								</ListItem>
							</List>
						</ClickAwayListener>
					</Paper>
				</Grow>
			)}
		</Popper>
	);
};
