import { Avatar, Box, Button, IconButton, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import '../../styles/alignmentMap.scss';
import OKRFlag from '../../images/okrFlag.svg';
import calendarSmall from '../../images/calendarSmall.svg';
import { KebabIcon, SettingIcon, ShareIconSmall, CreateDoc } from '../../config/svg/CommonSvg';
import krFlag from '../../images/krFlag.svg';
import cardLink from '../../images/cardLink.svg';
import { AddIconSvg, ProfileIcon } from '../../config/svg/CommonSvg';
import { AvatarGroup } from '@material-ui/lab';
import CircularProgress from './CircularProgress';

export interface RelaxedCardProps {

}

const RelaxedCard: React.SFC<any> = (props: any) => {
    return (
        <React.Fragment>
            <Box className="relaxedCard">
                <Box className="cardHeader">
                    <Box className="cardFlag">
                        <img src={OKRFlag} />
                    </Box>
                    <Typography className="cardTitle">Implement regular usage of OKRs by end of quarter to increase alignment</Typography>

                    <Box>
                        <IconButton
                            size="small"
                            aria-haspopup='true'
                            className="kebabIcon">
                            <KebabIcon />
                        </IconButton>
                    </Box>
                </Box>

                <Box className="okrType">
                    <Box className="okrCategory">Performance M</Box>
                    <Box className="hoverIcons">
                        <IconButton
                            size="small"
                            aria-haspopup='true'
                            className="icons">
                            <SettingIcon />
                        </IconButton>

                        <IconButton
                            size="small"
                            aria-haspopup='true'
                            className="icons">
                            <ShareIconSmall />
                        </IconButton>
                        
                        <IconButton
                            size="small"
                            aria-haspopup='true'
                            className="icons">
                            <CreateDoc />
                        </IconButton>
                    </Box>
                </Box>

                <Box className="alignedRow">
                    <Box className="usersAligned">
                        <Avatar
                            key={0}
                            alt={'VR'}
                            className='baseUser'
                        // src={ProfileIcon}
                        >VR</Avatar>
                        <Box className="UsersAligned">
                            <AvatarGroup max={10} className='contributor-list'>
                                {[0, 1, 2].map(
                                    (item, index) => (
                                        <Avatar
                                            // className={}
                                            key={`user-icon-${index}`}
                                            alt={`${index} ${index}`}
                                        // src={item.imagePath || ''}
                                        >
                                            VR
                                        </Avatar>
                                    )
                                )}
                            </AvatarGroup>
                        </Box>
                    </Box>

                    <Box className="cycleProgress">
                        <Box className="quaterCycle">
                            <Box className="dateBox">
                                Mar 19
                            <Box className="calendarIcon">
                                    <img src={calendarSmall} />
                                </Box>
                            </Box>
                            <Box className="cycle">Cycle: Q1, 2021</Box>
                        </Box>

                        <Box className="progressChart">
                            <CircularProgress percentage={66} />
                        </Box>
                    </Box>
                </Box>

                <Box className="krList">
                    {[0, 1].map((item, index) => (
                        <Box className="item" key={index}>
                            <img src={krFlag} />
                            <Tooltip arrow placement="top"
                                title="Increase each store weekly sales from $10K to Increase each store weekly sales from $10K to">
                                <Typography className="details">Increase each store weekly sales from $10K to Increase each store weekly sales from $10K to</Typography>
                            </Tooltip>
                            <Box className="percentage">30%</Box>
                            <IconButton
                                size="small"
                            // className="krOption"
                            >
                                <KebabIcon />
                            </IconButton>
                        </Box>
                    ))}
                </Box>

                <Box className="connectLink">
                    <img src={cardLink} />
                </Box>
            </Box>
        </React.Fragment>
    );
}

export default RelaxedCard;