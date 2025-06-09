import React, { Fragment, useEffect, useState } from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../../CommonComponent/MainDrawer';
import { DefaultSkillRoleList } from './DefaultSkillRoleList ';

export const SkillProficiencyDrawer: React.FC<any> = (props: any) => {
	const { rolesData, setOpenRoles } = props;
	const { t } = useTranslation();

	const handleDrawerClose = (event: any, type: string) => {
		if (type === 'save') {
		} else {
		}
		setOpenRoles({
			open: false,
			data: {},
		});
	};

	return (
		<>
			<MainDrawer
				open={true}
				transitionDuration={{ enter: 500, exit: 1000 }}
				children={
					<Box className='drawer-inner-content'>
						<DefaultSkillRoleList t={t} {...props} rolesData={rolesData} />
					</Box>
				}
				saveButtonText={t('saveBtn')}
				rightCloseBtn={true}
				drawerClassName={'main-drawer-panel main-drawer-subpanel'}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
			/>
		</>
	);
};
