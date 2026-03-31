import React from 'react';
import { useEffect, useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, Switch, InputAdornment, Paper, Typography, Box, Checkbox, FormControlLabel, FormGroup } from '@mui/material';
import TextField from '@mui/material/TextField';
import axiosClient from '../Common/AxiosClient';
import { Formik, Form } from 'formik';
import { API_STATIC_FOLDER_ASSETIMAGE, EndPoints } from "../Common/EndPoints";
import * as Yup from 'yup';
import ITAMSnackbar from '../Common/ITAMSnackbar';
import downloadAsExcel from '../Common/DownloadAsExcel';
import getCurrentTimestamp from '../Common/GetCurrentTimestamp';
import { createColumnHelper } from '@tanstack/react-table';
import CommonTanStackReactTable from '../CommonReactTableStructure/CommonTanStackReactTable';
import { ColumnFormatterMap } from '../Common/ColumnFormatterMap';

function MasDeviceType() {

    const columnHelper = createColumnHelper();
    const { user_id, login_id } = JSON.parse(localStorage.getItem("userData"));

    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);
    const [selectedRow, setSelectedRow] = useState(null);
    const [open, setOpen] = useState(false);
    const [color, setColor] = useState("#4d96ff");
    const [preview, setPreview] = useState(null);
    const [file, setFile] = useState(null);

    const InitialData = {
        id: 0,
        txtdevicetype: '',
        chkpermission: '',
        color: '',
        image: null,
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
        txtdevicetype: Yup.string().required('Required')
            .test(
                'check-exist',
                'Data already exists',
                async (value) => {
                    if (!value) return true;
                    const res = await axiosClient.post(
                        EndPoints.DEVICETYPE.CHECKEXIST + "?isInsert=" + (selectedRow ? false : true) + "&id=" + (selectedRow ? selectedRow.dev_id : 0),
                        JSON.stringify(value),
                        { headers: { "Content-Type": "application/json" } }
                    );
                    return res.data.isValid;
                }
            )
    });

    useEffect(() => {
        fetchData();
        console.log('data:', masGridData);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchData = async () => {
        axiosClient.post(EndPoints.DEVICETYPE.GETALL)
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
                                    size="small"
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

        const obj = {
            ...row.original, status: checked ? 1 : 0
            , last_update_by: login_id,
            last_update_id: user_id?.toString() ?? null,
            last_update_on: new Date()
        };

        const apiEndPoint = EndPoints.DEVICETYPE.UPDATE;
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
        setChkPermission({
            admin: rowData.permission.includes('admin'),
            manager: rowData.permission.includes('manager'),
            finance_admin: rowData.permission.includes('finance_admin'),
            fma_admin: rowData.permission.includes('fma_admin'),
        });
        setInitialValues({
            id: rowData.dev_id,
            txtdevicetype: rowData.device_type,
            chkpermission: rowData.permission,
            color: rowData.color,
            image: rowData.image,
            status: rowData.status,

            created_by: rowData.created_by,
            created_id: rowData.created_id,
            created_on: rowData.created_on,
            last_update_by: login_id,
            last_update_id: user_id?.toString() ?? null,
            last_update_on: new Date(),
        });
        setOpen(true);
    };

    const onSubmit = (values, { resetForm }) => {
        const apiEndPoint = selectedRow ? EndPoints.DEVICETYPE.UPDATE : EndPoints.DEVICETYPE.INSERT;
        setSelectedRow(null);
        console.log(chkPermission);
        let strChkPermission = '';
        if (chkPermission.admin) {
            strChkPermission = strChkPermission === '' ? 'admin' : strChkPermission + ',admin';
        }
        if (chkPermission.manager) {
            strChkPermission = strChkPermission === '' ? 'manager' : strChkPermission + ',manager';
        }
        if (chkPermission.fma_admin) {
            strChkPermission = strChkPermission === '' ? 'fma_admin' : strChkPermission + ',fma_admin';
        }
        if (chkPermission.finance_admin) {
            strChkPermission = strChkPermission === '' ? 'finance_admin' : strChkPermission + ',finance_admin';
        }
        const payload = {
            dev_id: values.id,
            device_type: values.txtdevicetype,
            status: values.status,
            permission: strChkPermission,
            color: color,

            created_by: selectedRow ? values.created_by : login_id,
            created_id: selectedRow ? values.created_id : user_id?.toString() ?? null,
            created_on: selectedRow ? values.created_on : new Date(),
            last_update_by: values.last_update_by,
            last_update_id: values.last_update_id,
            last_update_on: selectedRow ? values.last_update_on : null,
        };

        const formData = new FormData();
        formData.append("file", file);
        formData.append("data", JSON.stringify(payload));
        axiosClient
            // .post(apiEndPoint, payload)
            .post(apiEndPoint, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })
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


    const [chkPermission, setChkPermission] = useState({
        admin: false,
        manager: false,
        fma_admin: false,
        finance_admin: false
    });

    const handleChkPermissionChange = (e) => {
        setChkPermission({ ...chkPermission, [e.target.name]: e.target.checked });
    };

    const HandleSetColor = (value) => {
        setColor(value);
        setInitialValues({ ...initialValues, color: value });
    };

    const handleDownloadExcel = () => {
        const filaName = `${'IT Asset Management'}-${getCurrentTimestamp()}${'.xlsx'}`;
        downloadAsExcel(masGridData, filaName, "ValidationError");
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        if (!selectedFile.type.startsWith("image/")) {
            alert("Only image files allowed");
            return;
        }

        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
    };
    return (
        <div>
            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                        {/* LEFT SIDE */}
                        <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                            Manage Device Type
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
                                Excel
                            </Button>
                            <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                                Manage Setting/Manage Device Type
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

                                <DialogTitle>{(selectedRow ? 'Edit' : 'Add') + ' Device Type'}</DialogTitle>
                                <Form>
                                    <input type="hidden" name="chkpermission" value={formik.values.permission} />;
                                    <DialogContent>
                                        <TextField id="txtdevicetype" name='txtdevicetype' label='Device Type' size='small'
                                            onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtdevicetype}
                                            error={formik.touched.txtdevicetype && Boolean(formik.errors.txtdevicetype)}
                                            helperText={formik.touched.txtdevicetype && formik.errors.txtdevicetype}
                                        >
                                        </TextField>
                                        <FormGroup>
                                            <FormControlLabel
                                                control={<Checkbox checked={chkPermission.admin} onChange={handleChkPermissionChange} name="admin" />}
                                                label="Admin"
                                            />
                                            <FormControlLabel
                                                control={<Checkbox checked={chkPermission.manager} onChange={handleChkPermissionChange} name="manager" />}
                                                label="Manager"
                                            />
                                            <FormControlLabel
                                                control={<Checkbox checked={chkPermission.fma_admin} onChange={handleChkPermissionChange} name="fma_admin" />}
                                                label="FMA Admin"
                                            />
                                            <FormControlLabel
                                                control={<Checkbox checked={chkPermission.finance_admin} onChange={handleChkPermissionChange} name="finance_admin" />}
                                                label="Finance Admin"
                                            />
                                        </FormGroup>
                                        <br />

                                        <Box>

                                            {
                                                formik.values.image && (<img
                                                    src={`${API_STATIC_FOLDER_ASSETIMAGE}/${formik.values.image}`}
                                                    alt="asset"
                                                    width={250} height={250}
                                                />)
                                            }
                                            <Button variant="contained" component="label">
                                                Upload Image
                                                <input hidden type="file" accept="image/*" onChange={handleFileChange} />
                                            </Button>

                                            {preview && (
                                                <Box mt={2}>
                                                    <img src={preview} alt="preview" width={150} height={150} />
                                                </Box>
                                            )}
                                        </Box>
                                        <TextField
                                            label="Device Type Color"
                                            value={formik.values.color}
                                            onChange={(e) => HandleSetColor(e.target.value)}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <input
                                                            type="color"
                                                            value={formik.values.color}
                                                            onChange={(e) => HandleSetColor(e.target.value)}
                                                            style={{ width: 36, height: 36, border: "none", padding: 0, background: "transparent" }}
                                                            aria-label="Choose color"
                                                        />
                                                    </InputAdornment>
                                                ),
                                            }}
                                            sx={{ width: 260 }}
                                        />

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

export default MasDeviceType;