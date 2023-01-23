import React, { Fragment, useEffect, useRef, useState } from 'react';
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
import AvatarEditor from 'react-avatar-editor';
import ImageEditor from './ImageEditor';
import { createUUID } from '../../../../config/utils';
import { CreateBadge } from './CreateBadge';
import { getManageBadges, manageBadgesStatus } from '../../../../action/organization';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';

export const RecognizeSettings: React.FC<any> = (props: any) => {
	const { setOpenRecognizeDrawer, openRecognizeDrawer } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [badgesListData, setBadgesListData] = useState<any[]>([]);
	const { enqueueSnackbar } = useSnackbar();
	const [pagingInfo, setPagingInfo] = useState<any>({
		pageIndex: 1,
		pageSize: 10,
		totalPages: 1,
		totalRecords: 0,
	});
	useEffect(() => {
		getBadgesListing();
	}, []);

	const getBadgesListing = async (pageIndex = 1, pageSize = 10) => {
		const response: any = await dispatch(getManageBadges(`pageIndex=${pageIndex}&pageSize=${pageSize}`));
		if (Boolean(response) && response.data.status === 200) {
			setPagingInfo({
				pageIndex: response.data.entity.pageIndex,
				pageSize: response.data.entity.pageSize,
				totalPages: response.data.entity.totalPages,
				totalRecords: response.data.entity.totalRecords,
			});

			if (response.data.pageIndex === 1) {
				setBadgesListData(response.data.entity.records);
			} else {
				if (response.data.entity.records) {
					setBadgesListData([...badgesListData, ...response.data.entity.records]);
				} else if (response.data.entity.records === null) {
					setBadgesListData([]);
				}
			}
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};
	const toggleStatusBadges = async (item: any, e: any) => {
		const response: any = await dispatch(
			manageBadgesStatus({
				recognitionCategoryId: item.recognitionCategoryId,
				isActive: !item.isActive,
			})
		);

		if (Boolean(response) && response.data.status === 200) {
			const updatedList = badgesListData.map((managedData: any) => {
				if (item.recognitionCategoryId === managedData.recognitionCategoryId) {
					managedData.isActive = !managedData.isActive;
				}
				return managedData;
			});
			setBadgesListData(updatedList);
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};

	return (
		<>
			<Box className='okr-list-panel-head'>
				<List component='ul'>
					<ListItem className='recognize-col1'>
						<Typography variant='body2' className='sort-title' id={'badge-name'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('badgeName')}</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col2'>
						<Typography variant='body2' className='sort-title' id={'category'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('categoryLevel')}</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col3'>
						<Typography variant='body2' className='sort-title' id={'allow-to-post-by'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('allowToPostBy')}</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col4'>
						<Typography variant='body2' className='sort-title' id={'status'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('statusLabel')}</span>
							</span>
						</Typography>
					</ListItem>
				</List>
			</Box>
			<Box className='recognize-listing-area'>
				{badgesListData.length > 0 &&
					badgesListData.map((manageBadgesData: any) => {
						return (
							<Box className='recognize-listing-content'>
								<List component='ul'>
									<ListItem className='recognize-col1'>
										<Box className='recognize-badge-details'>
											<Box className='badge-icon'>
												<img src={manageBadgesData.filePath} alt='Thank You' />
											</Box>
											<Box className='badge-name'>
												<Typography>{manageBadgesData.name}</Typography>
											</Box>
										</Box>
										{/* <Box className='recognize-badge-actions'>
								<OKRButton icon={<EditIcon />} title={t('editLabel')} />
								<OKRButton icon={<DeleteIcon />} title={t('delete')} />
							</Box> */}
									</ListItem>
									<ListItem className='recognize-col2'>
										<Box className='recognize-review-status'>
											{manageBadgesData.isDefault ? (
												<Chip label={t('defaultLable')} />
											) : (
												<Chip label={t('addedByAdmin')} />
											)}
										</Box>
									</ListItem>
									<ListItem className='recognize-col3'>
										{manageBadgesData.isOnlyManager ? (
											<Typography variant='subtitle1'>Managers</Typography>
										) : (
											<Typography variant='subtitle1'>All</Typography>
										)}
									</ListItem>
									<ListItem className='recognize-col4'>
										<Box className='status-switch'>
											<FormControlLabel
												control={
													<Switch
														name='isMyPostFilter'
														checked={manageBadgesData.isActive}
														value={manageBadgesData.isActive}
														onChange={(e) => toggleStatusBadges(manageBadgesData, e)}
													/>
												}
												label={''}
											/>
										</Box>
									</ListItem>
								</List>
							</Box>
						);
					})}
			</Box>
			<CreateBadge {...props} />
			{pagingInfo?.totalPages > 1 && pagingInfo?.totalPages !== pagingInfo.pageIndex && (
				<List className='load-more-ul' disablePadding>
					<ListItem className='load-more'>
						<OKRButton
							handleClick={(e) => {
								getBadgesListing(pagingInfo.pageIndex + 1 || 1, 10);
							}}
							className={`load-more-btn btn-small-text`}
							text={t('loadMore')}
						/>
					</ListItem>
				</List>
			)}
		</>
	);
};
