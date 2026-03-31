import React from 'react';
import { ErrorMessage, Field } from 'formik';
import ControlTextError from './ControlTextError';
import { Typography, Box } from '@mui/material';

function ControlDropdown(props) {
    const { id, formik, isenabled, initvalue, label, name, color, options, ...rest } = props;
    return (
        <div className='form-control'>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {/* <label htmlFor={name}>{label}</label> */}
                <Typography sx={{ fontSize: "0.75rem" }}>{label}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Field as='select' id={name} name={name} {...rest} value={formik.values[name] || ""} style={{ width: "100%" }}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur} disabled={!isenabled}
                // error={formik.touched[name] && Boolean(formik.errors[name])}
                // helperText={formik.touched[name] && formik.errors[name]}
                >
                    {
                        options.map((option) => {
                            return (
                                <option key={option.id} value={option.value}>
                                    {option.value}
                                </option>
                            );
                        })
                    }
                </Field>
                <br />
            </Box>
            <ErrorMessage name={name} component={ControlTextError}></ErrorMessage>
        </div>
    );
}

export default ControlDropdown;