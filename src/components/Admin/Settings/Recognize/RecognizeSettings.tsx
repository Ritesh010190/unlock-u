import React, { Fragment } from 'react';
import { Box, Chip, FormControlLabel, List, ListItem, Switch, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import rockStar from '../../../../images/rockstar.svg';
import teamPlayer from '../../../../images/team-player.svg';
import thankYou from '../../../../images/thank-you.svg';
import { SortingIcon } from '../../../../config/svg/CommonSvgIcon';
import '../../../../styles/pages/admin/settings/recognizeSettings.scss';
import { MainDrawer } from '../../CommonComponent/MainDrawer';
import { RecognizeTemplateDrawer } from './RecognizeTemplateDrawer';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { OKRButton } from '../../../Common/OKRButton';
import { DeleteIcon, EditIcon } from '../../../../config/svg/CommonSvg';

export const RecognizeSettings: React.FC<any> = (props: any) => {
	const { setOpenRecognizeDrawer, openRecognizeDrawer } = props;
	const { t } = useTranslation();
	const handleDrawerClose = (event: any, type: string) => {
		setOpenRecognizeDrawer(false);
	};
	return (
		<>
			<Box className='okr-list-panel-head'>
				<List component='ul'>
					<ListItem className='recognize-col1'>
						<Typography variant='body2' className='sort-title' id={'badge-name'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('badgeName')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col2'>
						<Typography variant='body2' className='sort-title' id={'category'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('categoryLevel')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col3'>
						<Typography variant='body2' className='sort-title' id={'allow-to-post-by'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('allowToPostBy')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col4'>
						<Typography variant='body2' className='sort-title' id={'status'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('statusLabel')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
				</List>
			</Box>
			<Box className='recognize-listing-area'>
				<Box className='recognize-listing-content'>
					<List component='ul'>
						<ListItem className='recognize-col1'>
							<Box className='recognize-badge-details'>
								<Box className='badge-icon'>
									<img src={rockStar} alt='Thank You' />
								</Box>
								<Box className='badge-name'>
									<Typography>Rockstar</Typography>
								</Box>
							</Box>
							<Box className='recognize-badge-actions'>
								<OKRButton icon={<EditIcon />} title={t('editLabel')} />
								<OKRButton icon={<DeleteIcon />} title={t('delete')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col2'>
							<Box className='recognize-review-status'>
								<Chip label={t('defaultLable')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col3'>
							<Typography variant='subtitle1'>Managers</Typography>
						</ListItem>
						<ListItem className='recognize-col4'>
							<Box className='status-switch'>
								<FormControlLabel control={<Switch name='isMyPostFilter' />} label={''} />
							</Box>
						</ListItem>
					</List>
				</Box>
				<Box className='recognize-listing-content'>
					<List component='ul'>
						<ListItem className='recognize-col1'>
							<Box className='recognize-badge-details'>
								<Box className='badge-icon'>
									<img src={thankYou} alt='Thank You' />
								</Box>
								<Box className='badge-name'>
									<Typography>Thank You</Typography>
								</Box>
							</Box>
							<Box className='recognize-badge-actions'>
								<OKRButton icon={<EditIcon />} title={t('editLabel')} />
								<OKRButton icon={<DeleteIcon />} title={t('delete')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col2'>
							<Box className='recognize-review-status'>
								<Chip label={t('defaultLable')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col3'>
							<Typography variant='subtitle1'>All</Typography>
						</ListItem>
						<ListItem className='recognize-col4'>
							<Box className='status-switch'>
								<FormControlLabel control={<Switch name='isMyPostFilter' />} label={''} />
							</Box>
						</ListItem>
					</List>
				</Box>
				<Box className='recognize-listing-content'>
					<List component='ul'>
						<ListItem className='recognize-col1'>
							<Box className='recognize-badge-details'>
								<Box className='badge-icon'>
									<img src={teamPlayer} alt='Thank You' />
								</Box>
								<Box className='badge-name'>
									<Typography>Team Player</Typography>
								</Box>
							</Box>
							<Box className='recognize-badge-actions'>
								<OKRButton icon={<EditIcon />} title={t('editLabel')} />
								<OKRButton icon={<DeleteIcon />} title={t('delete')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col2'>
							<Box className='recognize-review-status'>
								<Chip label={t('defaultLable')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col3'>
							<Typography variant='subtitle1'>Managers</Typography>
						</ListItem>
						<ListItem className='recognize-col4'>
							<Box className='status-switch'>
								<FormControlLabel control={<Switch name='isMyPostFilter' />} label={''} />
							</Box>
						</ListItem>
					</List>
				</Box>
			</Box>

			{openRecognizeDrawer && (
				<MainDrawer
					open={openRecognizeDrawer}
					transitionDuration={{ enter: 500, exit: 1000 }}
					headerTitle={t('recognition')}
					//loader={ratingFormLoader}
					children={
						<Box className='drawer-inner-content'>
							<RecognizeTemplateDrawer {...props} />
						</Box>
					}
					saveButtonText={t('addBtn')}
					rightCloseBtn={false}
					isSaveDraft={false}
					//isSaveButtonDisabled={loader}
					//isDraftButtonDisabled={loader}
					handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
					handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
					handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
				/>
			)}
		</>
	);
};
