import React, { Fragment, useEffect, useRef, useState } from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';
import { DeleteIcon, EditIcon, SearchIcon } from '../../../../config/svg/CommonSvg';
import LinearLoader from '../../../Common/Loader';
import { CrossIcon, SortingIcon } from '../../../../config/svg/CommonSvgIcon';

export const StrategicObjectivesSettings: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [loader, setLoader] = useState<any>(false);

	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='admin-tabpanel-head-left'></Box>
					<Box className='admin-tabpanel-head-right'></Box>
				</Box>
				<Box className='okr-list-panel-head'>
					<List component='ul'>
						<ListItem className='recognize-col1'>
							<Typography variant='body2' className='sort-title asc'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('badgeName')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='recognize-col2'>
							<Typography variant='body2' className='sort-title asc'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('categoryLevel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='recognize-col3'>
							<Typography variant='body2' className='sort-title asc'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('allowToPostBy')}</span> <SortingIcon />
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
			</Box>
		</>
	);
};
