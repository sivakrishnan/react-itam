import React from 'react';
import { ErrorMessage, Field } from 'formik';
import Dateview from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import ControlTextError from './ControlTextError';
import { Typography, Box } from '@mui/material';

function ControlDatepicker(props) {
    const { id, formik, isenabled, initvalue, label, name, ...rest } = props;
    return (
        <div className='form-control'>
            {/* <label htmlFor={name}>{label}</label> */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {/* <label htmlFor={name}>{label}</label> */}
                <Typography sx={{ fontSize: "0.75rem" }}>{label}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Field name={name} value={formik.values[name] || ""} style={{ width: "100%" }}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur} disabled={!isenabled}
                >
                    {
                        ({ form, field }) => {
                            const { setFieldValue } = form;
                            const { value } = field;
                            return (
                                <Dateview id={name} {...field} {...rest} selected={value} autoComplete="off"
                                    sx={{ width: "100%" }}
                                    onChange={val => setFieldValue(name, val)} />
                            );
                        }
                    }
                </Field>
            </Box>
            <ErrorMessage name={name} component={ControlTextError}></ErrorMessage>
        </div >
    );
}

export default ControlDatepicker;