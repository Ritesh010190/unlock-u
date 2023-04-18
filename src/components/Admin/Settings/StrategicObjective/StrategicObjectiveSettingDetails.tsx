import React, { FC, useState } from 'react';
import { useSnackbar } from 'notistack';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Box, Chip, FormControlLabel, List, ListItem, Switch, Typography } from '@material-ui/core';
import { AddIconSvg, UserCirclePlaceholderIcon } from '../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { NoUnitsIcon, TeamIcon } from '../../../../config/svg/MyGoalSvg';
import { UserIcon } from '../../../../config/svg/CommonSvgIcon';
import { SearchUserPopover } from '../../../Common/SearchUserPopover';

export const StrategicObjectiveSettingDetails: FC<any> = (props: any) => {
	const { loader, setLoader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();

	const [addCreatorAnchorEl, setAddCreatorAnchorEl] = useState<HTMLElement | null>(null);
	const [addCreatorOpen, setAddCreatorOpen] = useState<boolean>(false);

	const handleAddCreatorClick = (event: any) => {
		setAddCreatorAnchorEl(addCreatorAnchorEl ? null : event.currentTarget);
		setAddCreatorOpen(true);
	};

	return (
		<>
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
		</>
	);
};
