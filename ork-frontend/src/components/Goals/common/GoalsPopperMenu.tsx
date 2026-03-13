import React, { useEffect, useState } from 'react';
import { NativePopper, NativeGrow, NativePaper } from '../utils/NativeMui';
import { OKRButton } from './GoalsButton';
import { KababIcon } from '../../../config/svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import { useClickAway } from '../hooks/useClickAway';

export const PopperMenu: React.FC<any> = (props) => {
	const {
		anchorEl,
		handleClose,
		open,
		children,
		connectorIcon = false,
		className,
		includeKebabMenu,
		popperPlacement,
		popperClassName,
		btnId,
	} = props;

	const [anchorKebabEl, setAnchorKebabEl] = useState<HTMLElement | null>(null);
	const [openKebabMenu, setOpenKebabMenu] = useState<boolean>(false);
	const { t } = useTranslation();

	const handleClick = (event: any) => {
		setAnchorKebabEl(anchorKebabEl ? null : event.currentTarget);
		setOpenKebabMenu(true);
	};

	const handleKebabMenuClose = () => {
		setAnchorKebabEl(null);
		setOpenKebabMenu(false);
	};

	const clickAwayRef = useClickAway<HTMLDivElement>(() => {
		if (includeKebabMenu ? openKebabMenu : open) {
			includeKebabMenu ? handleKebabMenuClose() : handleClose();
		}
	});

	useEffect(() => {
		if (props.menuClicked) {
			handleKebabMenuClose();
			props.setPopperMenuClicked(false);
		}
	}, [props.menuClicked]);

	return (
		<>
			{includeKebabMenu && (
				<OKRButton
					id={btnId}
					title={t('moreOptions')}
					className={`${className} ${openKebabMenu ? 'active' : ''}`}
					handleClick={handleClick}
					icon={<KababIcon />}
				/>
			)}
			<NativePopper
				className={popperClassName || `popper-menu ${connectorIcon ? '' : 'popper-menu-type1'}`}
				open={includeKebabMenu ? openKebabMenu : open}
				anchorEl={includeKebabMenu ? anchorKebabEl : anchorEl}
				placement={popperPlacement || 'bottom-end'}
				transition
			>
				{({ TransitionProps }: any) => (
					<NativeGrow {...TransitionProps}>
						<NativePaper>
							<div className='popper-menu-inner' ref={clickAwayRef}>
								{connectorIcon && <div className='connnector-icon'></div>}
								<ul className='MuiList-root MuiList-padding'>{children}</ul>
							</div>
						</NativePaper>
					</NativeGrow>
				)}
			</NativePopper>
		</>
	);
};
