import React from 'react';
import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CommentIcon } from '../../../config/svg/CommonSvg';
import CkEditor from '../../Common/CkEditor/CkEditor';
import { BottomArrowIcon, FinalRatingIcon2 } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { FinalRatingAssessmentForm } from './FinalRatingAssessmentForm';

export const FinalRatingAssessment: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [openFinalRating, setOpenFinalRating] = React.useState<Boolean>(false);
	const handleClickAway = () => {
		setOpenFinalRating(false);
	};
	const handleRatingDropdown = () => {
		setOpenFinalRating((prev: Boolean) => !prev);
	};
	const handleRatingClickAway = () => {
		setOpenFinalRating(false);
	};
	return (
		<>
			<FinalRatingAssessmentForm />
		</>
	);
};
