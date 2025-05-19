import React, { Fragment, useState } from 'react';
import { Avatar, Box, Chip, FormLabel, TextField, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { DeleteIcon } from '../../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../../Common/OKRButton';
import { Enums } from '../../../../../config/enums';
import { AddIconSvg, CrossIcon, SkillDevelopment } from '../../../../../config/svg/CommonSvgIcon';

export const FrameworkLevelList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return <Box className='framework-level-content'></Box>;
};
