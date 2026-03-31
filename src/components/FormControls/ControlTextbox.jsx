import React from 'react';
import { TextField, Typography, Box } from '@mui/material';
import { ErrorMessage } from 'formik';
import ControlTextError from './ControlTextError';

function ControlTextbox(props) {
    const { id, formik, isenabled, initvalue, label, name, color, ...rest } = props;
    return (
        <div className='form-control'>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {/* <label htmlFor={name}>{label}</label> */}
                <Typography sx={{ fontSize: "0.75rem" }}>{label}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <TextField id={name} name={name} color={color} {...rest} value={formik.values[name] || ""} size='small' sx={{ width: '100%' }}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur} disabled={!isenabled}
                    error={formik.touched[name] && Boolean(formik.errors[name])}
                    helperText={formik.touched[name] && formik.errors[name]} ></TextField>
            </Box>
        </div >
    );
}

export default ControlTextbox;