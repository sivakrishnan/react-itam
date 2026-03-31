import React from 'react';
import { useEffect, useState } from 'react';
import axiosClient from '../Common/AxiosClient';
import { EndPoints } from "../Common/EndPoints";
import ITAMSnackbar from '../Common/ITAMSnackbar';
import { ProcessStatus } from './ProcessStatus';
import { Button, TextField, Autocomplete, Grid, Checkbox, Paper, Typography, Box } from '@mui/material';
import { Form, Formik } from 'formik';
import getCurrentTimestamp from '../Common/GetCurrentTimestamp';
import downloadAsExcel from '../Common/DownloadAsExcel';
import { createColumnHelper } from '@tanstack/react-table';
import CommonTanStackReactTable from '../CommonReactTableStructure/CommonTanStackReactTable';
import { ColumnFormatterMap } from '../Common/ColumnFormatterMap';

function ReportsAssetWeekly() {

    const columnHelper = createColumnHelper();

    const getISOWeek = () => {
        const date = new Date();
        const tempDate = new Date(date);
        tempDate.setHours(0, 0, 0, 0);
        tempDate.setDate(tempDate.getDate() + 3 - ((tempDate.getDay() + 6) % 7));
        const week1 = new Date(tempDate.getFullYear(), 0, 4);
        return (
            1 +
            Math.round(
                ((tempDate - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7
            )
        );
    };
    const InitialData = {
        deviceType: [],
        location: [],
        weekRange: [],
        yearRange: [],
        processStatus: [],
        isInitialLoad: true,
    };

    const SELECT_ALL = { id: -1, value: "Select All" };
    const SELECT_ALL_Asset_Specific_Location = { id: -1, asset_specific_location: "Select All" };


    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);

    const [initialValues, setInitialValues] = useState(InitialData);
    const [dropdownDT, setDropdownDT] = useState([]);
    const [dropdownLoc, setDropdownLoc] = useState([]);
    const [dropdownProcessStatus, setDropdownProcessStatus] = useState([]);
    const [dropdownWeek, setDropdownWeek] = useState([]);
    const [dropdownYear, setDropdownYear] = useState([]);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    useEffect(() => {
        setDropdownWeek(getWeeksArray());
        setDropdownYear(getYearRange());
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    useEffect(() => {
        if (dropdownWeek.length && dropdownYear.length) {
            fetchData();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dropdownWeek, dropdownYear]);

    const getYearRange = () => {
        const currentYear = new Date().getFullYear();
        const startYear = currentYear - 7;
        const endYear = currentYear + 4;

        return Array.from(
            { length: endYear - startYear + 1 },
            (_, i) => {
                const year = startYear + i;
                return { id: year, value: year };
            }
        );
    };

    const getWeeksArray = () => {
        return Array.from({ length: 52 }, (_, index) => {
            const week = index + 1;
            return {
                id: week,
                value: week
            };
        });
    };

    const fetchData = async () => {
        axiosClient.post(EndPoints.ADD_ASSET.GET_ADD_ASSET_INITIAL_DROPDOWN)
            .then((res) => {
                setDropdownDT([SELECT_ALL, ...res.data.data.lstDT]);
                setDropdownLoc([SELECT_ALL, ...res.data.data.lstLoc]);
                setDropdownProcessStatus([SELECT_ALL, ...ProcessStatus]);

                setInitialValues(prev => {
                    const updated = { ...prev, weekRange: { id: getISOWeek(), value: getISOWeek() } };
                    return updated;
                });

                setInitialValues(prev => {
                    const updated = { ...prev, yearRange: { id: new Date().getFullYear(), value: new Date().getFullYear() } };
                    return updated;
                });
                getReport({
                    ...InitialData
                    , weekRange: { id: getISOWeek(), value: getISOWeek() }
                    , yearRange: { id: new Date().getFullYear(), value: new Date().getFullYear() }
                });
            })
            .catch((err) => console.error(err));
    };


    useEffect(() => {
        fetchReport(initialValues);
        console.log('data:', masGridData);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialValues]);


    const onSubmit = (values) => {
        fetchReport(values);
    };

    const getReport = (reportData) => {
        console.log('reportData---->', reportData);
        const apiEndPoint = EndPoints.REPORT_ASSET.REPORT_ASSET_WEEKLY;
        axiosClient
            .post(apiEndPoint, { ...reportData, weekRange: reportData.weekRange.id, yearRange: reportData.yearRange.id })
            .then((res) => {
                if (res.data.isSuccess) {
                    console.log(res.data.data);
                    setColumnOrder(res.data.schemaDetails.map(x => x.accessorKey));
                    setmasGridData(res.data.data);
                    setColumnDetail(
                        [
                            columnHelper.display({
                                id: 'sno',
                                header: 'S.No',
                                accessorKey: 'S.No',
                                enableSorting: false,
                                cell: ({ row }) => row.index + 1,
                            }),
                            ...res.data.schemaDetails.map(col => {
                                if (col.formatter) {
                                    return {
                                        ...col,
                                        cell: ({ getValue }) =>
                                            ColumnFormatterMap[col.formatter]?.(getValue()) ?? getValue()
                                    };
                                }
                                return col;
                            })
                        ]);
                }
            })
            .catch((err) => {
                console.error("Exception on fetching data", err);
                setSnackbar({
                    open: true,
                    message: 'Error Occurred',
                    severity: "error",
                });
            });
    };

    const fetchReport = (values) => {

        let reportData = {
            deviceType: values.deviceType.map(x => x.value),
            location: values.location.map(x => x.value),
            weekRange: parseInt(values.weekRange.value),
            yearRange: parseInt(values.yearRange.value),
            processStatus: values.processStatus.map(x => x.id),
            isInitialLoad: false
        };

        getReport(reportData);
    };

    const reportDownload = () => {
        const apiEndPoint = EndPoints.REPORT_ASSET.REPORT_ASSET__MONTHLY;
        let reportData = {
            deviceType: initialValues.deviceType.map(x => x.value),
            location: initialValues.location.map(x => x.value),
            processStatus: initialValues.processStatus.map(x => x.id),
            fromDate: initialValues.fromDate ? initialValues.fromDate.format("YYYY-MM-DDTHH:mm:ss") : null,
            toDate: initialValues.toDate ? initialValues.toDate.format("YYYY-MM-DDTHH:mm:ss") : null,
            isInitialLoad: false
        };
        axiosClient
            .post(apiEndPoint, reportData)
            .then((res) => {
                if (res.data.isSuccess) {
                    console.log(res.data.data);
                    const filaName = `${'Weekly_Report'}-${getCurrentTimestamp()}${'.xlsx'}`;
                    downloadAsExcel(res.data.data, filaName, "Weekly_Report");
                }
            })
            .catch((err) => {
                console.error("Exception on fetching data", err);
                setSnackbar({
                    open: true,
                    message: 'Error Occurred',
                    severity: "error",
                });
            });
    };

    return (
        <div>
            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                        {/* LEFT SIDE */}
                        <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                            Asset Weekly Range Report
                        </Typography>

                        {/* RIGHT SIDE */}
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                                Report / Asset Weekly Report
                            </Typography>
                        </Box>
                    </Box>
                </Paper>
            </Box>

            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Formik initialValues={initialValues} enableReinitialize onSubmit={onSubmit}>
                        {formik => (
                            <Form>
                                <br />
                                <Grid container spacing={2} sx={{ p: 1 }}>

                                    <Grid key={1} item size={2}>

                                        <Autocomplete id="deviceType" name="deviceType"
                                            multiple
                                            disableCloseOnSelect
                                            disablePortal

                                            sx={{
                                                width: '100%',
                                                "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                "& .MuiInputBase-root": { fontSize: "0.75rem" },
                                                "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                            }}

                                            options={dropdownDT || []}
                                            value={formik.values.deviceType || []}

                                            onChange={(event, newValue, reason, details) => {

                                                // If Select All clicked
                                                if (details?.option?.id === -1) {

                                                    const isAllSelected =
                                                        formik.values.deviceType.length === dropdownDT.length;

                                                    const updatedValue = isAllSelected
                                                        ? []
                                                        : dropdownDT;

                                                    formik.setFieldValue("deviceType", updatedValue);

                                                    setInitialValues(prev => ({
                                                        ...prev,
                                                        deviceType: updatedValue
                                                    }));

                                                    return;
                                                }
                                                formik.setFieldValue("deviceType", newValue);
                                                setInitialValues(prev => {
                                                    const updated = { ...prev, deviceType: newValue };
                                                    return updated;
                                                });
                                            }}

                                            getOptionLabel={(option) => String(option?.value ?? "")}

                                            isOptionEqualToValue={(option, value) =>
                                                option.id === value.id
                                            }

                                            renderOption={(props, option, { selected }) => (
                                                <li {...props} key={option.id}>
                                                    <Checkbox sx={{ p: 0.15 }}
                                                        checked={selected}
                                                    />
                                                    <Typography sx={{ fontSize: "0.75rem", paddingLeft: 0.5 }}> {option.value}</Typography>
                                                </li>
                                            )}

                                            renderTags={(selected, getTagProps) =>
                                                selected.length > 0 ? `${selected.length} selected` : ""
                                            }

                                            fullWidth

                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Device Type"
                                                    error={
                                                        formik.touched.deviceType &&
                                                        Boolean(formik.errors.deviceType)
                                                    }
                                                    helperText={
                                                        formik.touched.deviceType &&
                                                        formik.errors.deviceType
                                                    }
                                                />
                                            )}
                                        />
                                    </Grid>

                                    <Grid key={2} item size={2}>
                                        <Autocomplete id="location" name="location"
                                            multiple
                                            disableCloseOnSelect
                                            disablePortal

                                            sx={{
                                                width: '100%',
                                                "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                "& .MuiInputBase-root": { fontSize: "0.75rem" },
                                                "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                            }}

                                            options={dropdownLoc || []}
                                            value={formik.values.location || []}

                                            onChange={(event, newValue, reason, details) => {
                                                // If Select All clicked
                                                if (details?.option?.id === -1) {

                                                    const isAllSelected =
                                                        formik.values.location.length === dropdownLoc.length;

                                                    const updatedValue = isAllSelected
                                                        ? []
                                                        : dropdownLoc;

                                                    formik.setFieldValue("location", updatedValue);

                                                    setInitialValues(prev => ({
                                                        ...prev,
                                                        location: updatedValue
                                                    }));

                                                    return;
                                                }
                                                formik.setFieldValue("location", newValue);
                                                setInitialValues(prev => {
                                                    const updated = { ...prev, location: newValue };
                                                    return updated;
                                                });
                                            }}

                                            getOptionLabel={(option) =>
                                                typeof option === "string" ? option : option?.value ?? ""
                                            }

                                            isOptionEqualToValue={(option, value) =>
                                                option.id === value.id
                                            }

                                            renderOption={(props, option, { selected }) => (
                                                <li {...props} key={option.id}>
                                                    <Checkbox sx={{ p: 0.15 }}
                                                        checked={selected}
                                                    />
                                                    <Typography sx={{ fontSize: "0.75rem", paddingLeft: 0.5 }}> {option.value}</Typography>
                                                </li>
                                            )}

                                            renderTags={(selected, getTagProps) =>
                                                selected.length > 0 ? `${selected.length} selected` : ""
                                            }

                                            fullWidth

                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Location"
                                                    error={
                                                        formik.touched.location &&
                                                        Boolean(formik.errors.location)
                                                    }
                                                    helperText={
                                                        formik.touched.location &&
                                                        formik.errors.location
                                                    }
                                                />
                                            )}
                                        />
                                    </Grid>

                                    <Grid key={3} item size={2}>
                                        <Autocomplete
                                            id='weekRange' name='weekRange'
                                            disablePortal

                                            sx={{
                                                width: '100%',
                                                "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                "& .MuiInputBase-root": { fontSize: "0.75rem" },
                                                "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                            }}

                                            options={dropdownWeek || []}
                                            value={formik.values.weekRange || null}

                                            onChange={(event, newValue) => {
                                                formik.setFieldValue("weekRange", newValue);
                                                setInitialValues(prev => {
                                                    const updated = { ...prev, weekRange: newValue };
                                                    return updated;
                                                });
                                            }}

                                            getOptionLabel={(option) => String(option?.value ?? "")}

                                            isOptionEqualToValue={(option, value) =>
                                                option.id === value.id
                                            }

                                            renderOption={(props, option) => (
                                                <li {...props} key={option.id}>
                                                    <Typography sx={{ fontSize: "0.75rem", paddingLeft: 0.5 }}> {option.value}</Typography>
                                                </li>
                                            )}

                                            fullWidth
                                            renderInput={(params) => <TextField  {...params} label="Week Range"
                                                error={formik.touched.weekRange && Boolean(formik.errors.weekRange)}
                                                helperText={formik.touched.weekRange && formik.errors.weekRange} />}
                                        />
                                    </Grid>

                                    <Grid key={4} item size={2}>
                                        <Autocomplete
                                            id='yearRange' name='yearRange' value={formik.values.yearRange || null}
                                            disablePortal

                                            sx={{
                                                width: '100%',
                                                "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                "& .MuiInputBase-root": { fontSize: "0.75rem" },
                                                "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                            }}


                                            onChange={(event, newValue) => {
                                                formik.setFieldValue("yearRange", newValue);
                                                setInitialValues(prev => {
                                                    const updated = { ...prev, yearRange: newValue };
                                                    return updated;
                                                });
                                            }}
                                            options={dropdownYear || []}
                                            getOptionLabel={(option) => String(option?.value ?? "")}

                                            isOptionEqualToValue={(option, value) => option.id === value?.id}
                                            renderOption={(props, option) => (
                                                <li {...props} key={option.id}>
                                                    <Typography sx={{ fontSize: "0.75rem", paddingLeft: 0.5 }}> {option.value}</Typography>
                                                </li>
                                            )}

                                            fullWidth
                                            renderInput={(params) => <TextField  {...params} label="Year Range"
                                                error={formik.touched.yearRange && Boolean(formik.errors.yearRange)}
                                                helperText={formik.touched.yearRange && formik.errors.yearRange} />}
                                        />
                                    </Grid>

                                    <Grid key={5} item size={2}>

                                        <Autocomplete id="processStatus" name="processStatus"
                                            multiple
                                            disableCloseOnSelect
                                            disablePortal

                                            sx={{
                                                width: '100%',
                                                "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                "& .MuiInputBase-root": { fontSize: "0.75rem" },
                                                "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                            }}

                                            options={dropdownProcessStatus || []}
                                            value={formik.values.processStatus || []}

                                            onChange={(event, newValue, reason, details) => {
                                                // If Select All clicked
                                                if (details?.option?.id === -1) {

                                                    const isAllSelected =
                                                        formik.values.processStatus.length === dropdownProcessStatus.length;

                                                    const updatedValue = isAllSelected
                                                        ? []
                                                        : dropdownProcessStatus;

                                                    formik.setFieldValue("processStatus", updatedValue);

                                                    setInitialValues(prev => ({
                                                        ...prev,
                                                        processStatus: updatedValue
                                                    }));

                                                    return;
                                                }
                                                formik.setFieldValue("processStatus", newValue);
                                                setInitialValues(prev => {
                                                    const updated = { ...prev, processStatus: newValue };
                                                    console.log(updated);
                                                    return updated;
                                                });
                                            }}

                                            getOptionLabel={(option) => String(option?.value ?? "")}

                                            isOptionEqualToValue={(option, value) =>
                                                option.id === value.id
                                            }

                                            renderOption={(props, option, { selected }) => (
                                                <li {...props} key={option.id}>
                                                    <Checkbox sx={{ p: 0.15 }}
                                                        checked={selected}
                                                    />
                                                    <Typography sx={{ fontSize: "0.75rem", paddingLeft: 0.5 }}> {option.value}</Typography>
                                                </li>
                                            )}

                                            renderTags={(selected, getTagProps) =>
                                                selected.length > 0 ? `${selected.length} selected` : ""
                                            }

                                            fullWidth

                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Asset Status"
                                                    error={
                                                        formik.touched.processStatus &&
                                                        Boolean(formik.errors.processStatus)
                                                    }
                                                    helperText={
                                                        formik.touched.processStatus &&
                                                        formik.errors.processStatus
                                                    }
                                                />
                                            )}
                                        />
                                    </Grid>
                                </Grid>

                                <Button type="submit" variant='contained' color='primary' size='small' sx={{ m: 1, textTransform: 'none' }}>
                                    Submit
                                </Button>
                                <Button variant='contained' color='primary' size='small' onClick={reportDownload} sx={{ m: 1, textTransform: 'none' }}>
                                    To Excel</Button>
                            </Form>
                        )}
                    </Formik>
                </Paper>
            </Box>
            <CommonTanStackReactTable ColumnOrder={columnOrder} GridData={masGridData} ColumnDetail={columnDetail} ></CommonTanStackReactTable>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div>
    );
}

export default ReportsAssetWeekly;