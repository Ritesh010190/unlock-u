import React, { useState } from 'react';
import { Box, Chip, FormControlLabel, List, ListItem, Switch, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MissionIcon, NoUnitsIcon, VisionIcon } from '../../../../config/svg/MyGoalSvg';
import '../../../../styles/pages/admin/settings/strategicObjective.scss';
import CkEditor from '../../../Common/CkEditor/CkEditor';
import { OKRButton } from '../../../Common/OKRButton';
import { PastCycleIcon, TeamIcon, UserCirclePlaceholderIcon } from '../../../../config/svg/CommonSvg';
import { AddIconSvg, SortingIcon, UserIcon } from '../../../../config/svg/CommonSvgIcon';
import { SearchUserPopover } from '../../../Common/SearchUserPopover';
import { MissionVision } from './MissionVision';
import LinearLoader from '../../../Common/Loader';
import { PerspectiveList } from './PerspectiveList';

export const StrategicObjectiveSetting: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [loader, setLoader] = useState<boolean>(false);
	const [addCreatorAnchorEl, setAddCreatorAnchorEl] = useState<HTMLElement | null>(null);
	const [addCreatorOpen, setAddCreatorOpen] = React.useState<boolean>(false);
	const handleAddCreatorClick = (event: any) => {
		setAddCreatorAnchorEl(addCreatorAnchorEl ? null : event.currentTarget);
		setAddCreatorOpen(true);
	};
	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			<Typography variant='h4' className='font-weight-normal'>
				{t('strategicObjectiveSetting')}
			</Typography>
			<MissionVision loader={loader} setLoader={setLoader} />
			<Box className='so-setting-card full-rectangular-card'>
				<Box className='so-setting-head'>
					<Box>
						<Typography variant='h4' className='font-weight-normal'>
							{t('strategicObjectiveLabel')}
						</Typography>
						<Typography variant='subtitle2' className='subtitle3'>
							{t('soSettingSubHead')}
						</Typography>
					</Box>
				</Box>
				<Box className='so-setting-switch'>
					<FormControlLabel
						control={
							<Switch
								name='Set Strategic Objective'
								//disabled={!performanceFormData?.isThreeSixtyEnabled}
								//checked={}
							/>
						}
						label={t('setStrategicObjectiveLabel')}
					/>
				</Box>
				<Box className='so-setting-card-row'>
					<Box className='so-setting-card-col so-creator-col'>
						<Typography variant='h5' className='font-weight-normal'>
							{t('addCreatorSoLabel')}
						</Typography>
						<Box className='creator-info'>
							<UserCirclePlaceholderIcon />
							<OKRButton
								id='add-creator'
								className='add-btn2'
								icon={<AddIconSvg />}
								handleClick={handleAddCreatorClick}
							/>
							{addCreatorOpen && (
								<SearchUserPopover
									{...props}
									addContributorAnchorEl={addCreatorAnchorEl}
									addContributorOpen={addCreatorOpen}
									setAddContributorOpen={setAddCreatorOpen}
									setAddContributorAnchorEl={setAddCreatorAnchorEl}
									//isCustomStyle={customStyle}
									//onSelectedUser={onSelectedUser}
									//handleSearchUserInputChange={handleSearchUserInputChange}
									popperAddClassName={'user-quick-search-popover check-ins-quick-search'}
									customId={'role-card-src-field'}
								/>
							)}
						</Box>
						<Typography variant='subtitle1'>{t('addCreatorSoNotes')}</Typography>
					</Box>
					<Box className='so-setting-card-col'>
						<Typography variant='h5' className='font-weight-normal'>
							{t('visibiltySoSettingLabel')}
						</Typography>
						<Box className='setting-box-list'>
							<OKRButton className={`setting-box active`} icon={<NoUnitsIcon />} text={'None'} />
							<OKRButton className={`setting-box`} icon={<TeamIcon />} text={'All Users'} />
							<OKRButton className={`setting-box`} icon={<UserIcon />} text={'Specific Users'} />
						</Box>
					</Box>
				</Box>
				<Box className='so-setting-card-separator'></Box>
				<Box className='progress-setting-area'>
					<Box className='so-setting-head'>
						<Box>
							<Typography variant='h4' className='font-weight-normal'>
								{t('progress')}
							</Typography>
						</Box>
					</Box>
					<Box className='so-setting-switch'>
						<FormControlLabel
							control={
								<Switch
									name='Set Strategic Objective'
									//disabled={!performanceFormData?.isThreeSixtyEnabled}
									//checked={}
								/>
							}
							label={t('setProgressLabel')}
						/>
					</Box>
					<Box className='so-setting-card-row'>
						<Box className='so-setting-card-col so-creator-col'>
							<Box className='setting-box-list'>
								<OKRButton className={`setting-box active`} icon={<NoUnitsIcon />} text={'Auto Roll-up'} />
								<OKRButton className={`setting-box`} icon={<TeamIcon />} text={'Manual Update'} />
							</Box>
						</Box>
						<Box className='so-setting-card-col'>
							<Typography variant='h5' className='font-weight-normal'>
								{t('visibiltyProgresLabel')}
							</Typography>
							<Box className='setting-box-list'>
								<OKRButton className={`setting-box`} icon={<NoUnitsIcon />} text={'None'} />
								<OKRButton className={`setting-box active`} icon={<TeamIcon />} text={'All Users'} />
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='so-setting-card-actions'>
					<Box className='so-setting-card-actions-left'></Box>
					<Box className='so-setting-card-actions-right'>
						<OKRButton className='btn-link' text={t('resetLabel')} />
						<OKRButton className='btn-primary' text={t('saveBtn')} />
					</Box>
				</Box>
			</Box>
			<PerspectiveList t={t} loader={loader} setLoader={setLoader} />
		</>
	);
};
