import { Box, IconButton, Typography } from '@material-ui/core';
import * as React from 'react';
import { KebabIcon, ProfileIcon } from '../../../config/svg/CommonSvg';
import OKRFlag from '../../../images/okrFlag.svg';
import CircularProgress from '../CircularProgress';
import cardLink from '../../../images/cardLink.svg';

export interface CompactObjectveCardProps {

}

const CompactObjectveCard: React.SFC<CompactObjectveCardProps> = () => {
    return (
        <React.Fragment>
            <Box className="compactObject">
                <Box className="cardHeader">
                    <Box className="cardFlag">
                        <img src={OKRFlag} />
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
                <Box className="keyResults">
                    3 Key Results <Box className="contributors"><ProfileIcon /> 5</Box>
                </Box>
                <Box className="connectLink">
                    <img src={cardLink} />
                </Box>
            </Box>
        </React.Fragment>
    );
}

export default CompactObjectveCard;