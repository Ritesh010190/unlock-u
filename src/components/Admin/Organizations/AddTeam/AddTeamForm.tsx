import { Box, Tabs, Tab, Typography, Avatar, Chip, FormLabel } from '@material-ui/core';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import { TextInlineEdit } from '../../CommonComponent/TextInlineEdit';
import '../../styles/textInlineEdit.scss';
import { CameraIcon, CrossIcon, EditIcon } from '../../svg/CommonSvgIcon';
import { LeaderIcon, TeamsIcon } from '../../svg/formElementIcons';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import { UserAvatarGroup } from '../../CommonComponent/UserAvatarGroup';

export const AddTeamForm: React.FC<any> = (props) => {
	const { selectedAddNewUserTab, handleTabChange } = props;
	const { t } = useTranslation();
	const [inlineEdit, setInlineEdit] = React.useState(false);

	const handleClick = () => {
		setInlineEdit(true);
	};

	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}

	const handleDelete = () => {};
	const teamsOptions = [
		{ label: 'Albania', value: 355 },
		{ label: 'Argentina', value: 54 },
	];

	return (
		<Fragment>
			<Tabs
				className='admin-tabs drawer-tabs'
				value={selectedAddNewUserTab}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={t('teamDetailsLabel')} value={0} {...a11yProps(0)} />
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='drawer-blue-bg-full'>
						<Box className='drawer-input-field'>
							<UserAvatarGroup
								{...props}
								subTitle={t('addMembersLabel')}
								helpText={t('addMembersShortText')}
								addMember={true}
							/>
						</Box>
					</Box>
				</form>
			</Box>
		</Fragment>
	);
};
