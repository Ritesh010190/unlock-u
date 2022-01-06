import { Dialog, TextField, Slide, DialogContent, DialogActions, DialogContentText, Typography, Button } from '@material-ui/core';
import * as React from 'react';
import { OKRButton } from './OKRButton';
import { DrawerTransitionSetting } from '../../config/utils';
import { useTranslation } from 'react-i18next';
import { AlertUnsavedIcon } from '../../config/svg/GlobalSvg';

interface ConfirmDialogProps {
    className?: string;
    handleCancelClick: (event: any) => void;
    handleConfirmClick: () => void;
    handleDelete: (event: any) => void;
    // inputValue: string;
    openDialog: boolean;
    matchString: string;
}

export const DialogComponent: React.FC<any> = (props:any) => {    
    const { message, handleConfirmClick, matchString, handleCloseModal, modalOpen, module, isCancel } = props;

    const [userInputValue, setInputValue] = React.useState<string>('');
    const { t } = useTranslation();
    const [error, setError] = React.useState<string>('');

    React.useEffect(() => {
        return () => {
			setError('');
            setInputValue('');
		};
    }, [modalOpen]);

    const handleUserConfirmation = () => {
        if (userInputValue === matchString) {
            handleConfirmClick();
        } else {
            setError('Try again');
        }
    }

    const getButtonText = (type:any) => {
        if (module === 'information') {
            return type === 1 ? t('cancelBtn') : t('yesLabel');
        } else if (module === 'confirmation') {
            return type === 1 ? t('delete') : t('Cancel');
        }
    }

    return (
        <React.Fragment>
            <Dialog
                className='default-dialog'
                open={modalOpen}
                transitionDuration={DrawerTransitionSetting}
                onClose={handleCloseModal}
            >
                <DialogContent>
                    <AlertUnsavedIcon />
                    { module === 'information' ?
                        <DialogContentText 
                            id='alert-dialog-slide-description'
                            dangerouslySetInnerHTML={{ __html: message }}
                        ></DialogContentText>
                        : (<React.Fragment>
                            
                            <TextField value={userInputValue} onChange={(e) => setInputValue(e.target.value)} />
                            <Typography>{error}</Typography>
                        </React.Fragment>)
                    }
                </DialogContent>
                <DialogActions>
                    {!isCancel ? (
                        <React.Fragment>
                            {module === 'confirmation' ? (
                                    <React.Fragment>
                                        <Button className='button-blue-text' onClick={handleUserConfirmation} color='primary'>
                                            {getButtonText(1)}
                                        </Button>
                                        <Button className='button-blue-filled' onClick={(e) => handleCloseModal(e, 1)} color='primary'>
                                            {getButtonText(2)}
                                        </Button>
                                    </React.Fragment>
                                ) : (
                                    <React.Fragment>
                                        <Button className='button-blue-text' onClick={(e) => handleCloseModal(e, 2)} color='primary'>
                                            {getButtonText(1)}
                                        </Button>
                                        <Button className='button-blue-filled' onClick={(e) => handleCloseModal(e, 1)} color='primary'>
                                            {getButtonText(2)}
                                        </Button>
                                    </React.Fragment>
                                )
                            }
                        </React.Fragment>
                    ) : (
                        <Button className='button-blue-filled' onClick={(e) => handleCloseModal(e, 2)} color='primary'>
                            {t('okLabel')}
                        </Button>
                    )}
                </DialogActions>
            </Dialog>

        </React.Fragment>
    );
}
