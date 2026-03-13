import React from 'react';
import { useTranslation } from 'react-i18next';
import { NativeTooltip } from '../utils/NativeMui';
import { InformationIcon } from '../../../config/svg/CommonSvgIcon';

export const InformationMessage: React.FC<any> = (props) => {
	const { messageText, title, icon, toolTipClassName, html, className, iconImage } = props;
	const { t } = useTranslation();

	return (
		<div className={className || 'information-message'}>
			<NativeTooltip title={title || ''} arrow classes={{ popper: toolTipClassName || '' }}>
				<h6 className='text-okr-h6 no-sentence-case flex items-center gap-1'>
					{icon ? iconImage || <InformationIcon /> : ''}
					{html ? <span dangerouslySetInnerHTML={{ __html: t('infoVisibilitySettings') }}></span> : t(messageText)}
				</h6>
			</NativeTooltip>
		</div>
	);
};
