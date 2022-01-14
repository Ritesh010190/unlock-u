import { Box, List, ListItem, Typography } from '@material-ui/core';
import React, { Fragment } from 'react';
import { OKRButton } from '../../../Common/OKRButton';
import { KababIcon, TickIcon, UnLockIcon } from '../../svg/CommonSvgIcon';
import { ReportingToIcon, RoleIcon } from '../../svg/formElementIcons';
import { useTranslation } from 'react-i18next';
import '../../styles/bulkUserEdit.scss';

export const BulkUserEdit: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const { checkedUser } = props;
	return (
		<Fragment>
			<Box className={`bulk-user-edit-bar ${checkedUser && checkedUser.length > 0 ? 'active' : ''}`}>
				<Box className='bulk-user-selected'>
					<Typography variant='body1'>
						<TickIcon />
						{checkedUser && checkedUser.length} {t('selectedLabel')}
					</Typography>
				</Box>
				<Box className='bulk-user-action'>
					<List component='ul' disablePadding>
						<ListItem>
							<OKRButton icon={<RoleIcon />} title={t('changeRoleLabel')}></OKRButton>
						</ListItem>
						<ListItem>
							<OKRButton icon={<ReportingToIcon />} title={t('changeReportingLabel')}></OKRButton>
						</ListItem>
						<ListItem>
							<OKRButton icon={<UnLockIcon />} title={t('unlockLabel')}></OKRButton>
						</ListItem>
						<ListItem>
							<OKRButton icon={<KababIcon />} title={t('moreAction')}></OKRButton>
						</ListItem>
					</List>
				</Box>
			</Box>
		</Fragment>
	);
};
