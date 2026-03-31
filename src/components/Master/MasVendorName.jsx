import React from 'react';
import { useEffect, useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, Switch, Paper, Typography, Box } from '@mui/material';
import TextField from '@mui/material/TextField';
import axiosClient from '../Common/AxiosClient';
import { Formik, Form } from 'formik';
import { EndPoints } from "../Common/EndPoints";
import * as Yup from 'yup';
import ITAMSnackbar from '../Common/ITAMSnackbar';
import * as XLSX from "xlsx";
import { useAuthProvider } from '../Auth';
import downloadAsExcel from '../Common/DownloadAsExcel';
import getCurrentTimestamp from '../Common/GetCurrentTimestamp';
import { createColumnHelper } from '@tanstack/react-table';
import CommonTanStackReactTable from '../CommonReactTableStructure/CommonTanStackReactTable';
import { ColumnFormatterMap } from '../Common/ColumnFormatterMap';

function MasVendorName() {

    const columnHelper = createColumnHelper();
    const { user_id, login_id } = JSON.parse(localStorage.getItem("userData"));

    const { user } = useAuthProvider();

    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);
    const [selectedRow, setSelectedRow] = useState(null);
    const [open, setOpen] = useState(false);
    const [excelData, setExcelData] = useState([]);
    const [excelError, setExcelError] = useState('');

    const InitialData = {
        id: 0,
        txtVendorName: '',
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
        txtVendorName: Yup.string().required('Required')
            .test(
                'check-exist',
                'Data already exists',
                async (value) => {
                    if (!value) return true;
                    const res = await axiosClient.post(
                        EndPoints.VENDORNAME.CHECKEXIST + "?isInsert=" + (selectedRow ? false : true) + "&id=" + (selectedRow ? selectedRow.vend_id : 0),
                        JSON.stringify(value),
                        { headers: { "Content-Type": "application/json" } }
                    );
                    return res.data.isValid;
                }
            )
    });

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    const fetchData = async () => {
        axiosClient.post(EndPoints.VENDORNAME.GETALL)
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

        const apiEndPoint = EndPoints.VENDORNAME.UPDATE;
        axiosClient
            .post(apiEndPoint, obj)
            .then((res) => {
                if (res.data.isSuccess) {
                    fetchData();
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
            id: rowData.vend_id,
            txtVendorName: rowData.vendor_name,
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
        const apiEndPoint = selectedRow ? EndPoints.VENDORNAME.UPDATE : EndPoints.VENDORNAME.INSERT;
        setSelectedRow(null);

        const payload = {
            vend_id: values.id,
            vendor_name: values.txtVendorName,
            status: values.status,

            created_by: selectedRow ? values.created_by : login_id,
            created_id: selectedRow ? values.created_id : user_id?.toString() ?? null,
            created_on: selectedRow ? values.created_on : new Date(),
            last_update_by: values.last_update_by,
            last_update_id: values.last_update_id,
            last_update_on: selectedRow ? values.last_update_on : null,
        };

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
    const handleVendorBulkupload = (event) => {
        if (excelData.length > 0) {
            const apiEndPoint = `${EndPoints.VENDORNAME.BULKINSERT}?CreatedBy=${user.user_id}`;
            axiosClient
                .post(apiEndPoint, excelData.map(x => x.VendorName))
                .then((res) => {
                    if (res.data.isSuccess) {
                        if (res.data.isValid) {
                            fetchData();
                            setSnackbar({
                                open: true,
                                message: res.data.resMsg,
                                severity: "success",
                            });
                        }
                        else {
                            console.log(res.data.data);
                            setSnackbar({
                                open: true,
                                message: res.data.resMsg,
                                severity: "error",
                            });
                            const filaName = `${'ValidationError'}-${getCurrentTimestamp()}${'.xlsx'}`;
                            downloadAsExcel(res.data.data, filaName, "ValidationError");
                        }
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
        }
    };

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: "array" });

            const firstSheetName = workbook.SheetNames[0];

            const firstSheet = workbook.Sheets[firstSheetName];

            const jsonData = XLSX.utils.sheet_to_json(firstSheet, { defval: "" });

            const expectedHeaders = ["SerialNo", "VendorName"];
            const actualHeaders = Object.keys(jsonData[0] || {});
            const isValid =
                expectedHeaders.length === actualHeaders.length &&
                expectedHeaders.every((h, i) => h === actualHeaders[i]);

            if (!isValid) {
                setExcelData([]);
                console.error('excel not in correct format');
                setExcelError(`Invalid headers! Expected: ${expectedHeaders.join(', ')}`);
                return;
            }
            setExcelError('');
            setExcelData(jsonData);
            console.log(" Excel Data:", jsonData);
            // alert(`Read ${jsonData.length} rows from ${firstSheetName}`);
        };

        reader.readAsArrayBuffer(file);
    };

    const handleDownloadExcel = () => {
        const filaName = `${'IT Asset Management'}-${getCurrentTimestamp()}${'.xlsx'}`;
        downloadAsExcel(masGridData, filaName, "ValidationError");
    };

    return (
        <div>
            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                        {/* LEFT SIDE */}
                        <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                            Manage Vendor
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
                                Manage Setting/Manage Vendor
                            </Typography>
                        </Box>
                    </Box>
                </Paper>
            </Box>
            <input
                type="file"
                accept=".xlsx, .xls"
                onChange={handleFileUpload}
            />
            {excelError && <p style={{ color: 'red' }}>{excelError}</p>}
            {/* {excelData.length > 0 && (
                <pre>{JSON.stringify(excelData, null, 2)}</pre>
            )} */}
            <Button variant='contained' color='primary' size='small'
                onClick={handleVendorBulkupload}>
                Upload
            </Button>
            <Formik initialValues={initialValues} enableReinitialize validationSchema={validationSchema} onSubmit={onSubmit}>
                {
                    (formik) => {
                        return (
                            <Dialog open={open} onClose={handleClose}>

                                <DialogTitle>{(selectedRow ? 'Edit' : 'Add') + ' Vendor'}</DialogTitle>
                                <Form>
                                    <DialogContent>
                                        <TextField id="txtVendorName" name='txtVendorName' label='Vendor' size='small'
                                            onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtVendorName}
                                            error={formik.touched.txtVendorName && Boolean(formik.errors.txtVendorName)}
                                            helperText={formik.touched.txtVendorName && formik.errors.txtVendorName}
                                        >
                                        </TextField>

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

export default MasVendorName;