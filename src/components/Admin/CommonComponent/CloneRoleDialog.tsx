import { Checkbox, FormControlLabel, Switch, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import {
    Dialog,
    TextField,
    Slide,
    DialogContent,
    DialogActions,
    DialogContentText,
    Button,
    Box,
} from '@material-ui/core';
import { DrawerTransitionSetting } from '../../../config/utils';

interface CloneRoleComponentProps {

}

const CloneRoleComponent: React.FC<any> = (props:any) => {
    const { modalOpen, handleCloseModal, handleCloneSubmit } = props;
    const { t } = useTranslation();
    const [cloneObj, setCloneObj] = React.useState<any>({
		roleName: true,
		roleDescription: true,
		permission: true,
        isActive: true,
	});

    const handleCloneForm = (e:any) => {
        const { checked, name } = e.target;
        setCloneObj({
           ...cloneObj, 
           [name]: checked
        })
    }

    return (
        <Dialog
            className='default-dialog'
            open={modalOpen.open}
            transitionDuration={DrawerTransitionSetting}
            onClose={handleCloseModal}
        >
            <DialogContent>
                <Typography>{t('whatShouldBeCloned')}</Typography>
                <FormControlLabel
                    control={
                        <Checkbox 
                            name="roleName" 
                            checked={cloneObj.roleName}
                            onChange={handleCloneForm}
                        />
                    }
                    label="Role Name"
                />
                <FormControlLabel
                    control={
                        <Checkbox 
                            name="roleDescription" 
                            checked={cloneObj.roleDescription} 
                            onChange={handleCloneForm}
                        />
                    }
                    label="Role Discription"
                />
                <FormControlLabel
                    control={
                        <Checkbox 
                            name="permission" 
                            checked={cloneObj.permission} 
                            onChange={handleCloneForm}
                        />
                    }
                    label="Permissions"
                />
            </DialogContent>


            <DialogActions>
                <Switch
                    id='roleStatus'
                    name='isActive'
                    checked={cloneObj.isActive}
                    onChange={handleCloneForm}
                    inputProps={{ 'aria-label': 'controlled' }}
                />

                <Button className='button-blue-filled' color='primary'>
                    {t('cancelBtn')}
                </Button>

                <Button className='button-blue-filled' color='primary' onClick={(e) => handleCloneSubmit(e, cloneObj, modalOpen)}>
                    {t('clone')}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default CloneRoleComponent;