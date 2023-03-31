import {
	Box,
	Checkbox,
	Chip,
	Collapse,
	FormControlLabel,
	List,
	ListItem,
	Switch,
	Tooltip,
	Typography,
} from '@material-ui/core';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';
import { getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import { NoSearchRecord } from '../../Admin/CommonComponent/NoSearchRecord';
import { CycleDropdown } from '../../Common/CycleDropdown';
import { CycleDropdownQuickLinks } from '../../Common/CycleDropdownQuickLinks';
import { OKRButton } from '../../Common/OKRButton';
import { SearchField } from '../../Common/SearchField';
import { OkrProgressBar } from '../../OkrAction/OkrProgressBar';

export const SOObjectiveList: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return <Box className='so-objective-list'>List</Box>;
};
