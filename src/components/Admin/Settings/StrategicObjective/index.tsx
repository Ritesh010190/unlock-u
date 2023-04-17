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

export const StrategicObjectiveSetting: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [addCreatorAnchorEl, setAddCreatorAnchorEl] = useState<HTMLElement | null>(null);
	const [addCreatorOpen, setAddCreatorOpen] = React.useState<boolean>(false);
	const handleAddCreatorClick = (event: any) => {
		setAddCreatorAnchorEl(addCreatorAnchorEl ? null : event.currentTarget);
		setAddCreatorOpen(true);
	};
	return (
		<>
			<Typography variant='h4' className='font-weight-normal'>
				{t('strategicObjectiveSetting')}
			</Typography>
			<Box className='so-mv-setting-card full-rectangular-card'>
				<Box className='so-setting-card-top so-setting-card-row'>
					<Box className='so-setting-card-col'>
						<Box className='so-mv-tile-head'>
							<MissionIcon />
							<Typography>{t('missionLabel')}</Typography>
						</Box>
						<Box className='so-mv-tile-content'>
							<CkEditor {...props} />
						</Box>
					</Box>
					<Box className='so-setting-card-col'>
						<Box className='so-mv-tile-head'>
							<VisionIcon />
							<Typography>{t('visionLabel')}</Typography>
						</Box>
						<Box className='so-mv-tile-content'>
							<CkEditor {...props} />
						</Box>
					</Box>
				</Box>
				<Box className='so-setting-card-actions'>
					<Box className='so-setting-card-actions-left'>
						<OKRButton className='btn-link' text={t('historyLabel')} icon={<PastCycleIcon />} />
					</Box>
					<Box className='so-setting-card-actions-right'>
						<OKRButton className='btn-link' text={t('resetLabel')} />
						<OKRButton className='btn-primary' text={t('saveBtn')} />
					</Box>
				</Box>
			</Box>
			<Box className='so-setting-card full-rectangular-card'>
				<Box className='so-setting-head'>
					<Typography variant='h4' className='font-weight-normal'>
						{t('strategicObjectiveLabel')}
					</Typography>
					<Typography variant='subtitle2' className='subtitle3'>
						{t('soSettingSubHead')}
					</Typography>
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
						<Typography variant='h4' className='font-weight-normal'>
							{t('progress')}
						</Typography>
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
			<Box className='so-setting-card full-rectangular-card'>
				<Box className='so-setting-head'>
					<Typography variant='h4' className='font-weight-normal'>
						{t('perspectiveSO')}
					</Typography>
					<Typography variant='subtitle2' className='subtitle3'>
						{t('perspectiveSubHead')}
					</Typography>
				</Box>
				<Box className='okr-list-panel-head'>
					<List component='ul'>
						<ListItem className='perspective-col1'>
							<Typography variant='body2' className='sort-title asc' id='perspective-name'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('perspectiveNameLabel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='perspective-col2'>
							<Typography variant='body2' className='sort-title' id='perspective-cat'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('categoryLevel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='perspective-col3'>
							<Typography variant='body2' className='sort-title' id='perspective-status'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('statusLabel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
					</List>
				</Box>
				<Box className='perspective-listing-area'>
					<Box className='perspective-listing-content'>
						<List component='ul'>
							<ListItem className='perspective-col1'>
								<Typography>Finance</Typography>
							</ListItem>
							<ListItem className='perspective-col2'>
								<Box className='perspective-cat-chip'>
									<Chip label={t('defaultLable')} />
								</Box>
							</ListItem>
							<ListItem className='perspective-col3'>
								<Box className='status-switch'>
									<FormControlLabel control={<Switch name='Perspective Status' />} label={''} />
								</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='perspective-listing-content'>
						<List component='ul'>
							<ListItem className='perspective-col1'>
								<Typography>Customer</Typography>
							</ListItem>
							<ListItem className='perspective-col2'>
								<Box className='perspective-cat-chip'>
									<Chip label={t('addedByAdmin')} />
								</Box>
							</ListItem>
							<ListItem className='perspective-col3'>
								<Box className='status-switch'>
									<FormControlLabel control={<Switch name='Perspective Status' />} label={''} />
								</Box>
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</>
	);
};
