import React, { Component } from 'react'
import { Typography, Button } from '@material-ui/core';
import Bin from '../../../images/bin.svg';
import GreyBin from '../../../images/grey-bin.svg';
import AlertIcon from '../../../images/alert-icon.svg';
import DeleteIcon from '../../../images/delete-red.png';
import BlueDelete from '../../../images/blue-delete.svg';
import BlueTick from '../../../images/blue-tick-icon.svg';
import GreenDelete from '../../../images/green-delete.svg';
import GreenThumbsUp from '../../../images/green-thumbs-up.svg';


export class BulkUserUploading extends Component {
    render() {
        return (
            <div className='uploading-content'>
                <div className="uploading-bar">
                    <div className="bar">
                        <div className="success"></div>
                        <div className='inner-bar'>
                            <Typography>
                                File Name: UserInfoProLearning_June082020.xsl
                            </Typography>
                            <Button className='delete-icon'>
                                <img src={Bin} />
                            </Button>
                        </div>
                    </div>
                    <div className="bar">
                        <div className="uploading">
                            <Typography>89%</Typography>
                        </div>
                        <div className='inner-bar'>
                            <Typography>
                                File Name: UserInfoProLearning_June082020.xsl
                            </Typography>
                            <Button className='delete-icon'>
                                <img src={GreyBin} />
                            </Button>
                        </div>
                    </div>
                </div>
                <div className='confirm-alert-box'>
                    <div className='alert-inner-box failed'>
                        <Typography> <img src={AlertIcon} /> Report has failed</Typography>
                        <Button className='delete-icon'>
                                <img src={DeleteIcon} />
                        </Button>
                    </div>
                    <div className='alert-inner-box saved-auto'>
                        <Typography> <img src={BlueTick} /> Action saved automatically</Typography>
                        <Button className='delete-icon'>
                                <img src={BlueDelete} />
                        </Button>
                    </div>
                    <div className='alert-inner-box success'>
                        <Typography> <img src={GreenThumbsUp} /> The file(s) has been added.</Typography>
                        <Button className='delete-icon'>
                                <img src={GreenDelete} />
                        </Button>
                    </div>
                </div>
            </div>
        )
    }
}

export default BulkUserUploading
