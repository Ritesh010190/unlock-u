import React, { Fragment, useState, useEffect } from 'react';
import {
	Box,
	Chip,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Typography,
	TablePagination,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import {
	AddIconSvg,
	CloneIcon,
	CrossIcon,
	EditIcon,
	SortingIcon,
	TickIcon,
} from '../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { NoRecord } from '../../CommonComponent/NoRecord';
import { Visibility } from '../../../../config/svg/ProfileSvg';
import { DeleteIcon, KebabIcon } from '../../../../config/svg/CommonSvg';
import { PopperMenu } from '../../CommonComponent/PopperMenu';
import { useDispatch } from 'react-redux';
import { ratingFormList } from '../../../../action/adminSettings';
import { Enums } from '../../../../config/enums';

export const AssessmentManageForm: React.FC<any> = (props: any) => {
	const { setLoader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const [reviewFormList, setReviewFormList] = useState<any>(null);
	const [totalUser, setTotalUser] = useState(0);
	const [pageIndex, setPageIndex] = useState<any>(0);
	const [searchTextArray, setSearchTextArray] = useState<string>('');
	const [pageSize, setPageSize] = useState<any>(Enums.TEN);

	useEffect(() => {
		getRatingFormListDetails({
			publishType: 1, // 1 = ALL, 2 = Published, 3 = Unpublished || Draft
			finder: searchTextArray,
			pageIndex: 1,
			pageSize: pageSize,
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const getRatingFormListDetails = async (requestPayload: any) => {
		setLoader(true);
		const response: any = await dispatch(ratingFormList(requestPayload));
		console.log('getRatingFormListDetails ===> ', response);
		if (response) {
			!reviewFormList && setReviewFormList({ records: [] });
			if (response && response.data && response.data.status === 200) {
				const { entity } = response.data;
				const { records } = entity;
				const updatedData = { records: records };
				setReviewFormList(updatedData);
				setTotalUser(entity && entity.totalRecords);
				setLoader(false);
			} else {
				setLoader(false);
			}
		}
		setLoader(false);
	};
	const handleChangePage = (event: any, newPage: number) => {
		newPage = newPage + 1;
		setPageIndex(newPage);
		getRatingFormListDetails({
			publishType: 1,
			finder: searchTextArray,
			pageIndex: newPage,
			pageSize: pageSize,
		});
	};

	const handleChangeRowsPerPage = async (event: any) => {
		const pSize = event.target.value;
		setPageSize(pSize);
		setPageIndex(1);
		getRatingFormListDetails({
			publishType: 1,
			finder: searchTextArray,
			pageIndex: 1,
			pageSize: pSize,
		});
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<Box className='assessment-manage-form'>
			<Box className='drawer-input-field add-user-field'>
				<OKRButton className='add-btn2' id={'add-member-btn'} icon={<AddIconSvg />} color='primary' />
				<Typography variant='subtitle1'>
					<em>{t('addForm')}</em>
				</Typography>
			</Box>
			<Fragment>
				<Box className='user-list-pagination'>
					{totalUser ? (
						<TablePagination
							component='div'
							className='user-list-pagination'
							count={totalUser}
							page={pageIndex > 1 ? pageIndex - 1 : 0}
							onChangePage={handleChangePage}
							onPageChange={handleChangePage}
							rowsPerPage={pageSize}
							onChangeRowsPerPage={handleChangeRowsPerPage}
							SelectProps={{
								MenuProps: {
									PopoverClasses: { paper: 'okr-default-dropdown user-number-dropdown' },
								},
							}}
						/>
					) : (
						<></>
					)}
				</Box>
				<Box className='manage-form-listing'>
					<Fragment>
						<Box className='okr-list-panel-head'>
							<List component='ul' disablePadding>
								<ListItem className='manage-form-col1'>
									<Typography
										variant='body2'
										className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
										id='sort-name'
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>
												{'Template Name'} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='manage-form-col2'>
									<Typography
										variant='body2'
										className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
										id='sort-email'
									>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{'Status'} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='manage-form-col3'>
									<Typography
										variant='body2'
										className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
										id='sort-email'
									>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{'Created'} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='manage-form-col4'>
									<Typography
										variant='body2'
										className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
										id='sort-email'
									>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{'Last Updated'} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
							</List>
						</Box>
						<Box className='manage-form-list-content'>
							<List component='ul' disablePadding>
								<ListItem className='manage-form-col1'>
									<Typography>Annual Performance Review</Typography>
								</ListItem>
								<ListItem className='manage-form-col2'>
									<Chip label={t('publishedLevel')} />
								</ListItem>
								<ListItem className='manage-form-col3'>
									<Box>
										<Typography>April 1, 2022</Typography>
										<Typography variant='body2'>Robert Fox</Typography>
									</Box>
								</ListItem>
								<ListItem className='manage-form-col4'>
									<Box className=''>
										<Typography>April 1, 2022</Typography>
										<Typography variant='body2'>Robert Fox</Typography>
									</Box>
									<Box className='manage-form-actions'>
										<OKRButton icon={<Visibility />} title={t('preview')} />
										<OKRButton icon={<EditIcon />} title={t('editLabel')} />
										<PopperMenu
											popperClassName={'popper-menu manage-form-popper-menu'}
											anchorEl={anchorEl}
											handleClose={handleClose}
											includeKebabMenu={true}
											menuClicked={popperMenuClicked}
											setPopperMenuClicked={setPopperMenuClicked}
											{...props}
											children={
												<>
													<ListItem>
														<ListItemAvatar>
															<EditIcon />
														</ListItemAvatar>
														<ListItemText primary={t('editLabel')} />
													</ListItem>

													<ListItem>
														<ListItemAvatar>
															<CloneIcon />
														</ListItemAvatar>
														<ListItemText primary={t('clone')} />
													</ListItem>

													<ListItem>
														<ListItemAvatar>
															<DeleteIcon />
														</ListItemAvatar>
														<ListItemText primary={t('delete')} />
													</ListItem>
												</>
											}
										/>
										<OKRButton icon={<TickIcon />} title={t('moreActionsLevel')} />
									</Box>
								</ListItem>
							</List>
						</Box>
					</Fragment>
				</Box>
				{/* <NoRecord {...props} /> */}
			</Fragment>
		</Box>
	);
};
