import { Box, Button, IconButton, Typography } from '@material-ui/core';
import * as React from 'react';
import { KebabIcon, ProfileIcon, KrIcon } from '../../../config/svg/CommonSvg';
import OKRFlag from '../../../images/okrFlag.svg';
import cardLink from '../../../images/cardLink.svg';
import CircularProgress from '../CircularProgress';
import settingIcon from '../../../images/settingIcon.svg';
import infoIcon from '../../../images/infoIcon.svg';

export interface CompactStandaloneCardProps {

}

const CompactStandaloneCard: React.SFC<CompactStandaloneCardProps> = () => {
    return (
        <React.Fragment>
            <Box className="compactStandaloneCard">
                <Box className="cardWrapper">
                    <Box className="cardHeader">
                        <Box className="cardFlag">
                            <KrIcon />
                        </Box>
                        <Typography className="cardTitle">Implement regular usage of OKRs by end of quarter to increase alignment</Typography>
                        <Box className='progressChart'>
                            <CircularProgress percentage={25} />
                        </Box>
                        <Box>
                            <IconButton size='small' aria-haspopup='true' className='kebabIcon'>
                                <KebabIcon />
                            </IconButton>
                        </Box>
                    </Box>
                    <Box className='actionKeyResult'>
                        <Box className='actions'>
                            <img src={infoIcon} /> Action Required
						</Box>

                        <Box className='okrActionsBtn'>
                            <Button className='btn button-accept'>Accept</Button>
                            <Button className='btn button-decline'>Decline</Button>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </React.Fragment>
    );
}

export default CompactStandaloneCard;