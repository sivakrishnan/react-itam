import React from 'react';
import { ErrorMessage, Field } from 'formik';
import Dateview from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import ControlTextError from './ControlTextError';
import { Typography, Box } from '@mui/material';
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from 'dayjs';


function ControlDatepickerAdvanced(props) {
    const { formik, isenabled, label, name } = props;

    return (
        <div className="form-control">

            <Typography sx={{ fontSize: "0.75rem" }}>
                {label}
            </Typography>

            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                    value={
                        formik.values[name]
                            ? dayjs(formik.values[name])
                            : null
                    }
                    onChange={(newValue) => {
                        formik.setFieldValue(
                            name,
                            newValue ? newValue.toISOString() : null
                        );
                    }}
                    views={["year", "month", "day"]}
                    openTo="day"
                    format="DD-MM-YYYY"
                    disabled={!isenabled}
                    slotProps={{
                        textField: {
                            fullWidth: true,
                            size: "small",
                            autoComplete: "off",
                            error:
                                formik.touched[name] &&
                                Boolean(formik.errors[name]),
                            helperText:
                                formik.touched[name] &&
                                formik.errors[name],
                        },
                    }}
                />
            </LocalizationProvider>

        </div>
    );
}

export default ControlDatepickerAdvanced;