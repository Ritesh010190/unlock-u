import React from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from './GoalsButton';
import { confidenceIcon, confidenceIconId } from '../../../config/utils';

export const KrConfidence: React.FC<any> = (props) => {
	const {
		confidenceLabel,
		confidenceValue,
		handleConfidenceClick,
		showOnlySelected,
		showConfidenceLevelLabel,
	} = props;
	const { t } = useTranslation();

	return (
		<div className='confidence-selection'>
			{confidenceLabel && (
				<>
					<label id='confidence-label' className='label-des block text-okr-base font-bold mb-1'>
						{t('confidenceLabel')}
					</label>
					<p id='confidence-helptext' className='short-des-text text-okr-h6 text-okr-secondary1 mb-2'>
						{t('confidenceDes')}
					</p>
				</>
			)}
			<div className='confidence-row'>
				<div className='list-none p-0 m-0 flex'>
					{props.okrMasterData?.confidences.map((item: any, idx: number) =>
						(item.confidenceValue !== 0 && !showOnlySelected) ||
						(showOnlySelected && item.confidenceValue === confidenceValue) ? (
							<div key={idx} className='inline-flex'>
								<OKRButton
									className={`${item.confidenceValue === confidenceValue ? 'active ' : ''}`}
									id={confidenceIconId(item.confidenceValue)}
									tooltipClassName={`${item.confidenceId === 3 && 'tooltip-layout4'}`}
									text={confidenceLabel || showConfidenceLevelLabel ? item.confidenceName : ''}
									icon={confidenceIcon(item.confidenceValue)}
									title={
										<>
											<span className='text-okr-base font-bold'>{item.confidenceName}</span>
											{item.confidenceValue !== 0 && <em className='block mt-1 font-normal'>{item.description}</em>}
										</>
									}
									handleClick={() => handleConfidenceClick(item.confidenceValue)}
								/>
							</div>
						) : (
							<React.Fragment key={idx} />
						)
					)}
				</div>
			</div>
		</div>
	);
};
