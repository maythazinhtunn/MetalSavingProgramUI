import React from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Box,
    Grid
} from '@mui/material';

interface AddUserDialogProps {
    open: boolean;
    onClose: () => void;
    onCreate: () => void;
}

const inputStyle = {
    '& label.Mui-focused': {
        color: '#B8860B',
    },
    '& .MuiOutlinedInput-root': {
        '&.Mui-focused fieldset': {
            borderColor: '#B8860B',
        },
    },
    '& input': {
        caretColor: '#B8860B',
    },
};

const AddUserDialog: React.FC<AddUserDialogProps> = ({ open, onClose, onCreate }) => {
    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle color='#B8860B'>Add New User</DialogTitle>
            <DialogContent>
                <Box component="form" sx={{ mt: 1 }}>
                    <TextField fullWidth label="Username" margin="normal" sx={inputStyle} />

                    <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                        <TextField fullWidth label="First Name" sx={inputStyle} />
                        <TextField fullWidth label="Last Name" sx={inputStyle} />
                    </Box>

                    <TextField fullWidth label="Email" type="email" margin="normal" sx={inputStyle} />
                    <TextField fullWidth label="Phone Number" type="tel" margin="normal" sx={inputStyle} />
                    <TextField fullWidth label="Password" type="password" margin="normal" sx={inputStyle} />
                    <TextField fullWidth label="Confirm Password" type="password" margin="normal" sx={inputStyle} />
                </Box>

                <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                    <Button
                        fullWidth
                        onClick={onClose}
                        variant="outlined"
                        sx={{
                            borderColor: '#B8860B',
                            color: '#B8860B',
                            '&:hover': {
                                borderColor: '#DAA520',
                                backgroundColor: '#FAF3DC',
                            },
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        fullWidth
                        onClick={onCreate}
                        variant="contained"
                        sx={{
                            backgroundColor: '#B8860B',
                            color: 'white',
                            '&:hover': {
                                backgroundColor: '#DAA520',
                            }
                        }}
                    >
                        Create
                    </Button>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default AddUserDialog;
