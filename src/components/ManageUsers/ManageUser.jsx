import React from 'react';
import { useEffect, useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, Switch, Select, MenuItem, Checkbox, Paper, Typography, Box } from '@mui/material';
import TextField from '@mui/material/TextField';
import axiosClient from '../Common/AxiosClient';
import { Formik, Form } from 'formik';
import { EndPoints } from "../Common/EndPoints";
import * as Yup from 'yup';
import ITAMSnackbar from '../Common/ITAMSnackbar';
import downloadAsExcel from '../Common/DownloadAsExcel';
import getCurrentTimestamp from '../Common/GetCurrentTimestamp';
import { createColumnHelper } from '@tanstack/react-table';
import CommonTanStackReactTable from '../CommonReactTableStructure/CommonTanStackReactTable';
import { ColumnFormatterMap } from '../Common/ColumnFormatterMap';

function ManageUser() {

    const columnHelper = createColumnHelper();

    const { user_id, login_id } = JSON.parse(localStorage.getItem("userData"));

    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);
    const [selectedRow, setSelectedRow] = useState(null);
    const [open, setOpen] = useState(false);

    const InitialData = {
        user_id: 0,
        full_name: null,
        emp_id: null,
        login_id: null,
        email_id: null,
        designation: null || 0,
        img_name: null,
        color: null,
        email_status: 0,
        report_column: null,
        asset_upload: 0,
        user_since: null,
        user_last_login: null,

        status: 1,

        created_by: null,
        created_id: null,
        created_on: new Date(),
        last_update_by: null,
        last_update_id: null,
        last_update_on: new Date(),
    };

    const [initialValues, setInitialValues] = useState(InitialData);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const validationSchema = Yup.object({
        full_name: Yup.string().required('Required'),
        emp_id: Yup.string().required('Required').test(
            'check-exist',
            'Emp Id Already Exists',
            async (value) => {
                if (!value) return true;
                const res = await axiosClient.post(
                    EndPoints.MANAGE_USER.CHECKEXIST_EMP_ID + "?isInsert=" + (selectedRow ? false : true) + "&id=" + (selectedRow ? selectedRow.user_id : 0),
                    JSON.stringify(value),
                    { headers: { "Content-Type": "application/json" } }
                );
                return res.data.isValid;
            }
        ),
        login_id: Yup.string().required('Required')
            .test(
                'check-exist',
                'Login Id Already Exists',
                async (value) => {
                    if (!value) return true;
                    const res = await axiosClient.post(
                        EndPoints.MANAGE_USER.CHECKEXIST_LOGIN_ID + "?isInsert=" + (selectedRow ? false : true) + "&id=" + (selectedRow ? selectedRow.user_id : 0),
                        JSON.stringify(value),
                        { headers: { "Content-Type": "application/json" } }
                    );
                    return res.data.isValid;
                }
            ),
        email_id: Yup.string().email('Invalid Email Format').required('Required')
            .test(
                'check-exist',
                'Email Id Already Exists',
                async (value) => {
                    if (!value) return true;
                    const res = await axiosClient.post(
                        EndPoints.MANAGE_USER.CHECKEXIST_EMAIL_ID + "?isInsert=" + (selectedRow ? false : true) + "&id=" + (selectedRow ? selectedRow.user_id : 0),
                        JSON.stringify(value),
                        { headers: { "Content-Type": "application/json" } }
                    );
                    return res.data.isValid;
                }
            ),
        designation: Yup.string().notOneOf(['0'], 'Please select designation').required('Required'),
    });

    useEffect(() => {
        fetchData();
        console.log('data:', masGridData);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchData = async () => {
        axiosClient.post(EndPoints.MANAGE_USER.GETALL)
            .then((res) => {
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
                        ...res.data.schemaDetails.filter(col => col.accessorKey !== 'status').map(col => {
                            if (col.formatter) {
                                return {
                                    ...col,
                                    cell: ({ getValue }) =>
                                        ColumnFormatterMap[col.formatter]?.(getValue()) ?? getValue()
                                };
                            }
                            return col;
                        }),
                        columnHelper.display({
                            id: 'action',
                            header: 'Action',
                            accessorKey: 'Action',
                            enableSorting: false,
                            enableColumnFilter: false,

                            cell: ({ row }) => (
                                <Button
                                    variant="contained"
                                    size="small"
                                    color="primary"
                                    sx={{
                                        fontSize: "0.7rem", textAlign: "center", minWidth: "auto", padding: "2px  8px",
                                        minHeight: "24px", textTransform: "none",
                                    }}
                                    onClick={() => handleEdit(row.original)}
                                >
                                    Edit
                                </Button>
                            ),
                        }),
                        columnHelper.accessor('status', {
                            id: 'status',
                            header: 'Status',
                            accessorKey: 'Status',
                            enableColumnFilter: false,
                            enableSorting: true,

                            cell: ({ row, getValue }) => (
                                <Switch
                                    checked={Boolean(getValue())}
                                    onChange={(e) =>
                                        handleStatusChange(
                                            row.original.area_id,
                                            e.target.checked,
                                            row
                                        )
                                    }
                                    color="primary"
                                />
                            ),
                        }),
                    ]);
            })
            .catch((err) => console.error(err));
    };

    const handleStatusChange = (Id, checked, row) => {

        const obj = { ...row.original, status: checked ? 1 : 0, last_update_on: new Date() };

        const apiEndPoint = EndPoints.MANAGE_USER.UPDATE;
        axiosClient
            .post(apiEndPoint, obj)
            .then((res) => {
                if (res.data.isSuccess) {
                    fetchData();
                    console.log("Status updated Success");
                    setSnackbar({
                        open: true,
                        message: res.data.resMsg,
                        severity: "success",
                    });
                }
            })
            .catch((err) => {
                console.error("Status update failed", err);
                setSnackbar({
                    open: true,
                    message: 'Error Occurred',
                    severity: "error",
                });
            });
    };

    const handleClickOpen = () => {
        setSelectedRow(null);
        setInitialValues(InitialData);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleEdit = (rowData) => {
        setSelectedRow(rowData);
        setInitialValues({
            user_id: rowData.user_id,
            full_name: rowData.full_name,
            emp_id: rowData.emp_id,
            login_id: rowData.login_id,
            email_id: rowData.email_id,
            status: rowData.status,
            email_status: rowData.email_status,
            asset_upload: rowData.asset_upload,

            designation: rowData.designation,

            created_by: rowData.created_by,
            created_id: rowData.created_id,
            created_on: rowData.created_on,
            last_update_by: login_id,
            last_update_id: user_id?.toString() ?? null,
            last_update_on: new Date().toISOString(),
        });
        setOpen(true);
    };

    const handleDownloadExcel = () => {
        const filaName = `${'ITAM-UsersDetails'}-${getCurrentTimestamp()}${'.xlsx'}`;
        downloadAsExcel(masGridData, filaName, "ITAM-Users");
    };

    const onSubmit = (values, { resetForm }) => {
        const apiEndPoint = selectedRow ? EndPoints.MANAGE_USER.UPDATE : EndPoints.MANAGE_USER.INSERT;
        setSelectedRow(null);

        const payload = {
            user_id: values.user_id,
            full_name: values.full_name,
            emp_id: values.emp_id,
            login_id: values.login_id,
            email_id: values.email_id,
            designation: values.designation,
            status: values.status,

            email_status: values.email_status,
            asset_upload: values.asset_upload,

            created_by: selectedRow ? values.created_by : login_id,
            created_id: selectedRow ? values.created_id : user_id?.toString() ?? null,
            created_on: selectedRow ? values.created_on : new Date().toISOString(),
            last_update_by: values.last_update_by,
            last_update_id: values.last_update_id,
            last_update_on: selectedRow ? values.last_update_on : null,
        };
        console.log('data:', payload);
        axiosClient
            .post(apiEndPoint, payload)
            .then((res) => {
                if (res.data.isSuccess) {
                    resetForm();
                    handleClose();
                    fetchData();
                    setSnackbar({
                        open: true,
                        message: res.data.resMsg,
                        severity: "success",
                    });
                }
            })
            .catch((err) => {
                console.error("Insert failed", err);
                setSnackbar({
                    open: true,
                    message: 'Error Occurred',
                    severity: "error",
                });
            });
    };

    return (
        <div>
            {/* <Button variant='contained' color='primary' size='small'
                onClick={handleClickOpen}>
                Add
            </Button>
            <Button variant='contained' color='primary' size='small'
                onClick={handleDownloadExcel}>
                Excel
            </Button> */}

            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                        {/* LEFT SIDE */}
                        <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                            Manage Users
                        </Typography>

                        {/* RIGHT SIDE */}
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>

                            <Button
                                sx={{ textTransform: 'none' }}
                                variant='contained'
                                color='primary'
                                size='small'
                                onClick={handleClickOpen}
                            >
                                Add
                            </Button>
                            <Button
                                sx={{ textTransform: 'none' }}
                                variant='contained'
                                color='primary'
                                size='small'
                                onClick={handleDownloadExcel}
                            >
                                Export Users
                            </Button>
                            <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                                Manage Users/Users
                            </Typography>
                        </Box>
                    </Box>
                </Paper>
            </Box>
            <Formik initialValues={initialValues} enableReinitialize validationSchema={validationSchema} onSubmit={onSubmit}>
                {
                    (formik) => {
                        return (
                            <Dialog open={open} onClose={handleClose}>

                                <DialogTitle>{(selectedRow ? 'Edit' : 'Add') + ' Manage Users'}</DialogTitle>
                                <Form>
                                    <DialogContent>
                                        <TextField id="full_name" name='full_name' label='Name' size='small'
                                            onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.full_name}
                                            error={formik.touched.full_name && Boolean(formik.errors.full_name)}
                                            helperText={formik.touched.full_name && formik.errors.full_name}
                                        >
                                        </TextField>
                                        <br />
                                        <br />
                                        <TextField id="emp_id" name='emp_id' label='Emp ID' size='small'
                                            onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.emp_id}
                                            error={formik.touched.emp_id && Boolean(formik.errors.emp_id)}
                                            helperText={formik.touched.emp_id && formik.errors.emp_id}
                                        >
                                        </TextField>
                                        <br />
                                        <br />
                                        <TextField id="login_id" name='login_id' label='Login ID' size='small'
                                            onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.login_id}
                                            error={formik.touched.login_id && Boolean(formik.errors.login_id)}
                                            helperText={formik.touched.login_id && formik.errors.login_id}
                                        >
                                        </TextField>
                                        <br />
                                        <br />

                                        <TextField id="email_id" name='email_id' label='Email ID' size='small'
                                            onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.email_id}
                                            error={formik.touched.email_id && Boolean(formik.errors.email_id)}
                                            helperText={formik.touched.email_id && formik.errors.email_id}
                                        >
                                        </TextField>
                                        <br />
                                        <br />
                                        <Select
                                            // labelId="lblassetlocationcategory"
                                            id="designation"
                                            name="designation"
                                            value={formik.values.designation || '0'}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            label="Role"
                                            size='small'
                                        >
                                            <MenuItem key='0' value='0'>
                                                <em>Please Select Designation</em>
                                            </MenuItem>
                                            <MenuItem key='1' value='admin'>
                                                <em>Admin</em>
                                            </MenuItem>
                                            <MenuItem key='2' value='manager'>
                                                <em>Manager</em>
                                            </MenuItem>
                                            {/* <MenuItem key='3' value='FMA admin'>
                                                <em>FMA admin</em>
                                            </MenuItem> */}
                                            <MenuItem key='4' value='it_admin'>
                                                <em>IT admin</em>
                                            </MenuItem>
                                            <MenuItem key='5' value='finance_admin'>
                                                <em>Finance admin</em>
                                            </MenuItem>

                                        </Select>
                                        <br />
                                        <br />

                                        <Checkbox id="email_status" name='email_status' value={formik.values.email_status}
                                            checked={formik.values.email_status === 1}
                                            onChange={(e) => {
                                                formik.setFieldValue("email_status", e.target.checked ? 1 : 0);
                                            }} />
                                        Email Trigger

                                        <br />

                                        <Checkbox id="asset_upload" name='asset_upload' value={formik.values.asset_upload}
                                            checked={formik.values.asset_upload === 1}
                                            onChange={(e) => {
                                                formik.setFieldValue("asset_upload", e.target.checked ? 1 : 0);
                                            }} />
                                        Asset Upload
                                        <br />

                                    </DialogContent>
                                    <DialogActions>
                                        <Button variant='contained' color='error' size='small' onClick={handleClose} sx={{ textTransform: 'none' }}>Cancel</Button>

                                        <Button type="submit" variant='contained' color='primary' size='small' sx={{ textTransform: 'none' }} disabled={!formik.isValid}>
                                            {selectedRow ? "Update" : "Submit"}
                                        </Button>
                                    </DialogActions>
                                </Form>
                            </Dialog>
                        );
                    }
                }
            </Formik>

            <CommonTanStackReactTable ColumnOrder={columnOrder} GridData={masGridData} ColumnDetail={columnDetail} ></CommonTanStackReactTable>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />

        </div>
    );
}

export default ManageUser;