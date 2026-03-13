import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NativePopper as Popper, NativeTooltip as Tooltip } from '../../utils/NativeMui';

import { OKRButton } from '../../common/GoalsButton';
import { ReportsTooltipIcon } from '../../../../config/svg/CommonSvgIcon';
import { useClickAway } from '../../hooks/useClickAway';

export const SelectedParameterTooltip: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const { okrRecommendationRequest } = props;

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const clickAwayRef = useClickAway<HTMLDivElement>(handleClose);
	return (
		<>
			<span
				aria-owns={open ? 'mouse-over-popover' : undefined}
				aria-haspopup='true'
				onClick={handleOpen}
				//onMouseLeave={handleClose}
				className='filter-info-box'
			>
				<OKRButton id={'btnId'} icon={<ReportsTooltipIcon />} className={'info-icon'} />
				<Popper
					className={'role-description-popup report-header-tooltip selected-tooltip-wrap'}
					open={open}
					anchorEl={anchorEl}
					transition
					placement={'bottom-start'}
				>
					<div ref={clickAwayRef} className='textarea-expand generate-okr-filter-selected'>
						<div style={{ padding: 0 }}>
							<div>
								<h5>{t('strategicObjLabel')}: </h5>
								<p>{okrRecommendationRequest.so ? okrRecommendationRequest.so : '--'}</p>
							</div>
							<div>
								<h5>{t('designationLabel')}: </h5>
								<p>{okrRecommendationRequest.designation ? okrRecommendationRequest.designation : '--'}</p>
							</div>
							<div>
								<h5>{t('departmentLabel')}: </h5>
								<p>{okrRecommendationRequest.department ? okrRecommendationRequest.department : '--'}</p>
							</div>
							<div>
								<h5>{t('industryLabel')}: </h5>
								<p>{okrRecommendationRequest.industry ? okrRecommendationRequest.industry : '--'}</p>
							</div>
						</div>
					</div>
				</Popper>
			</span>
		</>
	);
};
