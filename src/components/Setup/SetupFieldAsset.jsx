import React from 'react';
import { useEffect, useState } from 'react';
import { Checkbox } from '@mui/material';
import axiosClient from '../Common/AxiosClient';
import { EndPoints } from "../Common/EndPoints";
import ITAMSnackbar from '../Common/ITAMSnackbar';
import { createColumnHelper } from '@tanstack/react-table';
import CommonTanStackReactTable from '../CommonReactTableStructure/CommonTanStackReactTable';
import { ColumnFormatterMap } from '../Common/ColumnFormatterMap';


function SetupFieldAsset() {

    const columnHelper = createColumnHelper();
    const { user_id, login_id } = JSON.parse(localStorage.getItem("userData"));

    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);
    const [selectedRow, setSelectedRow] = useState(null);
    const [open, setOpen] = useState(false);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const initialValues = {
        id: selectedRow ? selectedRow.dev_id : 0,
        lbldevicetype: selectedRow ? selectedRow.area : '',

        lblassetfield: selectedRow ? selectedRow.asset_fields : '',
        lbldashboardfield: selectedRow ? selectedRow.dash_fields : '',
        lblreportfield: selectedRow ? selectedRow.report_fields : '',
        sufAsset: {
            asset_specific_location: selectedRow ? selectedRow.sufAsset.asset_specific_location : 0,
        },


        status: selectedRow ? selectedRow.status : 1,

        created_by: selectedRow ? selectedRow.created_by : null,
        created_id: selectedRow ? selectedRow.created_id : null,
        created_on: selectedRow ? selectedRow.created_on : null,
        last_update_by: selectedRow ? selectedRow.last_update_by : null,
        last_update_id: selectedRow ? selectedRow.last_update_id : null,
        last_update_on: selectedRow ? selectedRow.last_update_on : null,
    };

    useEffect(() => {
        fetchData();
        console.log('data:', masGridData);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    const SetupFieldColumnAsset = [
        // {
        //     id: 'asset_specific_location',
        //     header: 'Asset Specific Location',
        //     accessorKey: 'asset_specific_location',
        //     disableSortBy: true,
        //     disableFilters: true,
        //     cell: ({ row }) => {
        //         return (
        //             <Checkbox size="small"
        //                 checked={Boolean(row.original.sufAsset.asset_specific_location)} value={'asset_specific_location'}
        //                 onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
        //                 color="primary"
        //             />
        //         );
        //     },
        // },
        columnHelper.display({
            id: 'asset_specific_location',
            header: 'Asset Specific Location',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.asset_specific_location)}
                    value="asset_specific_location"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'area',
            header: 'Area',
            accessorKey: 'Area',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.area)} value="area"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'make_type',
            header: 'Make Type',
            accessorKey: 'make_type',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.make_type)} value="make_type"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'model_type',
            header: 'Model Type',
            accessorKey: 'model_type',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.model_type)} value="model_type"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'network_equiment',
            header: 'Network Equiment',
            accessorKey: 'network_equiment',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.network_equiment)} value="network_equiment"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'status',
            header: 'Status',
            accessorKey: 'status',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox
                    size="small"
                    checked={Boolean(row.original?.sufAsset?.status)} value="status"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'team',
            header: 'Team',
            accessorKey: 'team',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.team)} value="team"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'vendor_name',
            header: 'Vendor Name',
            accessorKey: 'vendor_name',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.vendor_name)} value="vendor_name"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'warranty_status',
            header: 'Warranty Status',
            accessorKey: 'warranty_status',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.warranty_status)} value="warranty_status"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'hard_disc_count_1',
            header: 'Hard Disc Count 1',
            accessorKey: 'hard_disc_count_1',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.hard_disc_count_1)} value="hard_disc_count_1"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'hard_disc_count_2',
            header: 'Hard Disc Count 2',
            accessorKey: 'hard_disc_count_2',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.hard_disc_count_2)} value="hard_disc_count_2"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'hard_disc_count_3',
            header: 'Hard Disc Count 3',
            accessorKey: 'hard_disc_count_3',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.hard_disc_count_3)} value="hard_disc_count_3"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'hard_disc_count_4',
            header: 'Hard Disc Count 4',
            accessorKey: 'hard_disc_count_4',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.hard_disc_count_4)} value="hard_disc_count_4"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'hard_disc_count_5',
            header: 'Hard Disc Count 5',
            accessorKey: 'hard_disc_count_5',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.hard_disc_count_5)} value="hard_disc_count_5"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'hard_disc_count_6',
            header: 'Hard Disc Count 6',
            accessorKey: 'hard_disc_count_6',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.hard_disc_count_6)} value="hard_disc_count_6"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'hard_disc_count_7',
            header: 'Hard Disc Count 7',
            accessorKey: 'hard_disc_count_7',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.hard_disc_count_7)} value="hard_disc_count_7"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'hard_disc_count_8',
            header: 'Hard Disc Count 8',
            accessorKey: 'hard_disc_count_8',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.hard_disc_count_8)} value="hard_disc_count_8"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'hard_disc_count_9',
            header: 'Hard Disc Count 9',
            accessorKey: 'hard_disc_count_9',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.hard_disc_count_9)} value="hard_disc_count_9"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'hard_disc_count_10',
            header: 'Hard Disc Count 10',
            accessorKey: 'hard_disc_count_10',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.hard_disc_count_10)} value="hard_disc_count_10"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ram_slot_1',
            header: 'Ram Slot 1',
            accessorKey: 'ram_slot_1',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ram_slot_1)} value="ram_slot_1"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ram_slot_2',
            header: 'Ram Slot 2',
            accessorKey: 'ram_slot_2',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ram_slot_2)} value="ram_slot_2"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ram_slot_3',
            header: 'Ram Slot 3',
            accessorKey: 'ram_slot_3',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ram_slot_3)} value="ram_slot_3"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ram_slot_4',
            header: 'Ram Slot 4',
            accessorKey: 'ram_slot_4',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ram_slot_4)} value="ram_slot_4"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ram_slot_5',
            header: 'Ram Slot 5',
            accessorKey: 'ram_slot_5',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ram_slot_5)} value="ram_slot_5"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ram_slot_6',
            header: 'Ram Slot 6',
            accessorKey: 'ram_slot_6',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ram_slot_6)} value="ram_slot_6"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ram_slot_7',
            header: 'Ram Slot 7',
            accessorKey: 'ram_slot_7',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ram_slot_7)} value="ram_slot_7"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ram_slot_8',
            header: 'Ram Slot 8',
            accessorKey: 'ram_slot_8',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ram_slot_8)} value="ram_slot_8"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ram_slot_9',
            header: 'Ram Slot 9',
            accessorKey: 'ram_slot_9',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ram_slot_9)} value="ram_slot_9"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ram_slot_10',
            header: 'Ram Slot 10',
            accessorKey: 'ram_slot_10',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ram_slot_10)} value="ram_slot_10"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'user',
            header: 'User',
            accessorKey: 'user',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.user)} value="user"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'department',
            header: 'Department',
            accessorKey: 'department',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.department)} value="department"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'cpu',
            header: 'CUP',
            accessorKey: 'cpu',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.cpu)} value="cpu"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ownership',
            header: 'Ownership',
            accessorKey: 'ownership',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ownership)} value="ownership"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'image_version',
            header: 'Image Version',
            accessorKey: 'image_version',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.image_version)} value="image_version"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'ip_address',
            header: 'IP Address',
            accessorKey: 'ip_address',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.ip_address)} value="ip_address"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'imei_number',
            header: 'IMEI Number',
            accessorKey: 'imei_number',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.imei_number)} value="imei_number"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'invoice_date',
            header: 'Invoice Date',
            accessorKey: 'invoice_date',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.invoice_date)} value="invoice_date"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'serial_number',
            header: 'Serial Number',
            accessorKey: 'serial_number',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.serial_number)} value="serial_number"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'host_name',
            header: 'Host Name',
            accessorKey: 'host_name',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.host_name)} value="host_name"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'host_description',
            header: 'Host Description',
            accessorKey: 'host_description',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.host_description)} value="host_description"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'data_port',
            header: 'Data port',
            accessorKey: 'data_port',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.data_port)} value="data_port"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'free_hdd_slot_1',
            header: 'Free Hdd Slot 1',
            accessorKey: 'free_hdd_slot_1',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.free_hdd_slot_1)} value="free_hdd_slot_1"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'free_hdd_slot_2',
            header: 'Free Hdd Slot 2',
            accessorKey: 'free_hdd_slot_2',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.free_hdd_slot_2)} value="free_hdd_slot_2"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'free_hdd_slot_3',
            header: 'Free Hdd Slot 3',
            accessorKey: 'free_hdd_slot_3',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.free_hdd_slot_3)} value="free_hdd_slot_3"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'free_hdd_slot_4',
            header: 'Free Hdd Slot 4',
            accessorKey: 'free_hdd_slot_4',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.free_hdd_slot_4)} value="free_hdd_slot_4"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'free_hdd_slot_5',
            header: 'Free Hdd Slot 5',
            accessorKey: 'free_hdd_slot_5',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.free_hdd_slot_5)} value="free_hdd_slot_5"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'free_hdd_slot_6',
            header: 'Free Hdd Slot 6',
            accessorKey: 'free_hdd_slot_6',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.free_hdd_slot_6)} value="free_hdd_slot_6"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'free_hdd_slot_7',
            header: 'Free Hdd Slot 7',
            accessorKey: 'free_hdd_slot_7',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.free_hdd_slot_7)} value="free_hdd_slot_7"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'free_hdd_slot_8',
            header: 'Free Hdd Slot 8',
            accessorKey: 'free_hdd_slot_8',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.free_hdd_slot_8)} value="free_hdd_slot_8"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'free_hdd_slot_9',
            header: 'Free Hdd Slot 9',
            accessorKey: 'free_hdd_slot_9',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.free_hdd_slot_9)} value="free_hdd_slot_9"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'free_hdd_slot_10',
            header: 'Free Hdd Slot 10',
            accessorKey: 'free_hdd_slot_10',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.free_hdd_slot_10)} value="free_hdd_slot_10"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'raid_info',
            header: 'Raid Info',
            accessorKey: 'raid_info',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.raid_info)} value="raid_info"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'available_space_details',
            header: 'Available Space Details',
            accessorKey: 'available_space_details',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.available_space_details)} value="available_space_details"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'usable_space_details',
            header: 'Usable Space Details',
            accessorKey: 'usable_space_details',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.usable_space_details)} value="usable_space_details"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'os_details',
            header: 'OS Details',
            accessorKey: 'os_details',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.os_details)} value="os_details"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'po_number',
            header: 'PO Number',
            accessorKey: 'po_number',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.po_number)} value="po_number"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'invoice_number',
            header: 'Invoice Number',
            accessorKey: 'invoice_number',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.invoice_number)} value="invoice_number"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'far_number',
            header: 'Far Number',
            accessorKey: 'far_number',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.far_number)} value="far_number"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'warranty_remaining_days',
            header: 'Warranty Remaining Days',
            accessorKey: 'warranty_remaining_days',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.warranty_remaining_days)} value="warranty_remaining_days"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'warranty_start_date',
            header: 'Warranty Start Date',
            accessorKey: 'warranty_start_date',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.warranty_start_date)} value="warranty_start_date"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'warranty_end_date',
            header: 'Warranty End Date',
            accessorKey: 'warranty_end_date',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.warranty_end_date)} value="warranty_end_date"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'amc',
            header: 'AMC',
            accessorKey: 'amc',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.amc)} value="amc"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'amc_start_date',
            header: 'AMC Start Date',
            accessorKey: 'amc_start_date',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.amc_start_date)} value="amc_start_date"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'amc_end_date',
            header: 'AMC End Date',
            accessorKey: 'amc_end_date',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.amc_end_date)} value="amc_end_date"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'amc_given_to',
            header: 'AMC Given To',
            accessorKey: 'amc_given_to',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.amc_given_to)} value="amc_given_to"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'extension',
            header: 'Extension',
            accessorKey: 'extension',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.extension)} value="extension"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'display_name',
            header: 'Display Name',
            accessorKey: 'display_name',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.display_name)} value="display_name"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'rack_number',
            header: 'Rack Number',
            accessorKey: 'rack_number',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.rack_number)} value="rack_number"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'fiber_module',
            header: 'Fiber Module',
            accessorKey: 'fiber_module',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.fiber_module)} value="fiber_module"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'graphic_card',
            header: 'Graphic Card',
            accessorKey: 'graphic_card',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.graphic_card)} value="graphic_card"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'remarks',
            header: 'Remarks',
            accessorKey: 'remarks',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.remarks)} value="remarks"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'configuration_description',
            header: 'Configuration Description',
            accessorKey: 'configuration_description',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.configuration_description)} value="configuration_description"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
        columnHelper.display({
            id: 'component_name',
            header: 'Component Name',
            accessorKey: 'component_name',
            enableSorting: false,
            enableColumnFilter: false,
            cell: ({ row }) => (
                <Checkbox size="small"
                    checked={Boolean(row.original?.sufAsset?.component_name)} value="component_name"
                    onChange={(e) => handleStatusChange(row.original.dev_id, e.target.checked, e.target.value, row)}
                    color="primary"
                />
            ),
        }),
    ];

    const fetchData = async () => {
        axiosClient.post(EndPoints.DEVICETYPE.GETDEVICETYPEFORASSET)
            .then((res) => {
                setColumnOrder(res.data.schemaDetails.map(x => x.accessorKey));
                setmasGridData(res.data.data);
                setColumnDetail(
                    [
                        columnHelper.display({
                            id: 'sno',
                            header: 'S.No',
                            accessorKey: 'S.No',
                            enableColumnFilter: false,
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
                        ...SetupFieldColumnAsset,
                    ]);
            })
            .catch((err) => console.error(err));
    };

    const handleStatusChange = (Id, checked, value, row) => {

        //let obj = { ...row.original };
        let obj = {
            ...row.original
            , last_update_by: login_id,
            last_update_id: user_id?.toString() ?? null,
            last_update_on: new Date()
        };
        let setupfieldAsset = row.original.asset_fields;
        console.log(setupfieldAsset);
        if (checked) {
            if (setupfieldAsset === '') {
                setupfieldAsset = setupfieldAsset?.includes(value) ? setupfieldAsset : value;
            }
            setupfieldAsset = setupfieldAsset?.includes(value) ? setupfieldAsset : setupfieldAsset + ',' + value;
        }
        else {
            setupfieldAsset = setupfieldAsset?.includes(value) ? setupfieldAsset.replace(',' + value, '') : setupfieldAsset;
        }

        // #region check the value 
        if (value === 'asset_specific_location') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    asset_specific_location: checked ? true : false
                }
            };
        }
        if (value === 'asset_id') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    asset_id: checked ? true : false
                }
            };
        }

        if (value === 'asset_status') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    asset_status: checked ? true : false
                }
            };
        }
        if (value === 'device_type') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    device_type: checked ? true : false
                }
            };
        }
        if (value === 'location') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    location: checked ? true : false
                }
            };
        }
        if (value === 'asset_location_type') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    asset_location_type: checked ? true : false
                }
            };
        }
        if (value === 'asset_location_category') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    asset_location_category: checked ? true : false
                }
            };
        }
        if (value === 'asset_specific_location') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    asset_specific_location: checked ? true : false
                }
            };
        }
        if (value === 'asset_modify') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    asset_modify: checked ? true : false
                }
            };
        }
        if (value === 'amc') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    amc: checked ? true : false
                }
            };
        }
        if (value === 'amc_start_date') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    amc_start_date: checked ? true : false
                }
            };
        }
        if (value === 'amc_end_date') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    amc_end_date: checked ? true : false
                }
            };
        }
        if (value === 'amc_given_to') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    amc_given_to: checked ? true : false
                }
            };
        }
        if (value === 'area') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    area: checked ? true : false
                }
            };
        }
        if (value === 'asset') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    asset: checked ? true : false
                }
            };
        }
        if (value === 'asset_status_sub') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    asset_status_sub: checked ? true : false
                }
            };
        }
        if (value === 'available_space_details') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    available_space_details: checked ? true : false
                }
            };
        }
        if (value === 'cpu') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    cpu: checked ? true : false
                }
            };
        }
        if (value === 'extension') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    extension: checked ? true : false
                }
            };
        }
        if (value === 'department') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    department: checked ? true : false
                }
            };
        }
        if (value === 'display_name') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    display_name: checked ? true : false
                }
            };
        }
        if (value === 'fiber_module') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    fiber_module: checked ? true : false
                }
            };
        }
        if (value === 'free_hdd_slot_1') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    free_hdd_slot_1: checked ? true : false
                }
            };
        }
        if (value === 'free_hdd_slot_2') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    free_hdd_slot_2: checked ? true : false
                }
            };
        }
        if (value === 'free_hdd_slot_3') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    free_hdd_slot_3: checked ? true : false
                }
            };
        }
        if (value === 'free_hdd_slot_4') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    free_hdd_slot_4: checked ? true : false
                }
            };
        }
        if (value === 'free_hdd_slot_5') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    free_hdd_slot_5: checked ? true : false
                }
            };
        }
        if (value === 'free_hdd_slot_6') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    free_hdd_slot_6: checked ? true : false
                }
            };
        }
        if (value === 'free_hdd_slot_7') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    free_hdd_slot_7: checked ? true : false
                }
            };
        }
        if (value === 'free_hdd_slot_8') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    free_hdd_slot_8: checked ? true : false
                }
            };
        }
        if (value === 'free_hdd_slot_9') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    free_hdd_slot_9: checked ? true : false
                }
            };
        }
        if (value === 'free_hdd_slot_10') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    free_hdd_slot_10: checked ? true : false
                }
            };
        }
        if (value === 'graphic_card') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    graphic_card: checked ? true : false
                }
            };
        }
        if (value === 'network_equipment') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    network_equipment: checked ? true : false
                }
            };
        }
        if (value === 'hard_disk_size') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disk_size: checked ? true : false
                }
            };
        }
        if (value === 'hard_disc_count_1') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disc_count_1: checked ? true : false
                }
            };
        }
        if (value === 'hard_disc_count_2') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disc_count_2: checked ? true : false
                }
            };
        }
        if (value === 'hard_disc_count_3') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disc_count_3: checked ? true : false
                }
            };
        }
        if (value === 'hard_disc_count_4') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disc_count_4: checked ? true : false
                }
            };
        }
        if (value === 'hard_disc_count_5') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disc_count_5: checked ? true : false
                }
            };
        }
        if (value === 'hard_disc_count_6') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disc_count_6: checked ? true : false
                }
            };
        }
        if (value === 'hard_disc_count_7') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disc_count_7: checked ? true : false
                }
            };
        }
        if (value === 'hard_disc_count_8') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disc_count_8: checked ? true : false
                }
            };
        }
        if (value === 'hard_disc_count_9') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disc_count_9: checked ? true : false
                }
            };
        }
        if (value === 'hard_disc_count_10') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disc_count_10: checked ? true : false
                }
            };
        }
        if (value === 'hard_disc_count') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    hard_disc_count: checked ? true : false
                }
            };
        }
        if (value === 'host_description') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    host_description: checked ? true : false
                }
            };
        }
        if (value === 'image_version') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    image_version: checked ? true : false
                }
            };
        }
        if (value === 'imei_number') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    imei_number: checked ? true : false
                }
            };
        }
        if (value === 'invoice_number') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    invoice_number: checked ? true : false
                }
            };
        }
        if (value === 'invoice_date') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    invoice_date: checked ? true : false
                }
            };
        }
        if (value === 'ip_address') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ip_address: checked ? true : false
                }
            };
        }
        if (value === 'make_type') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    make_type: checked ? true : false
                }
            };
        }
        if (value === 'model_type') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    model_type: checked ? true : false
                }
            };
        }
        if (value === 'mac_id') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    mac_id: checked ? true : false
                }
            };
        }
        if (value === 'network_equiment') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    network_equiment: checked ? true : false
                }
            };
        }
        if (value === 'os_details') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    os_details: checked ? true : false
                }
            };
        }
        if (value === 'work_station_number') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    work_station_number: checked ? true : false
                }
            };
        }
        if (value === 'team') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    team: checked ? true : false
                }
            };
        }
        if (value === 'host_name') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    host_name: checked ? true : false
                }
            };
        }
        if (value === 'serial_number') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    serial_number: checked ? true : false
                }
            };
        }
        if (value === 'status') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    status: checked ? true : false
                }
            };
        }
        if (value === 'po_number') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    po_number: checked ? true : false
                }
            };
        }
        if (value === 'ownership') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ownership: checked ? true : false
                }
            };
        }
        if (value === 'data_port') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    data_port: checked ? true : false
                }
            };
        }
        if (value === 'monitor_1') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    monitor_1: checked ? true : false
                }
            };
        }
        if (value === 'far_number') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    far_number: checked ? true : false
                }
            };
        }
        if (value === 'raid_info') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    raid_info: checked ? true : false
                }
            };
        }
        if (value === 'ram_slot_1') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ram_slot_1: checked ? true : false
                }
            };
        }
        if (value === 'ram_slot_2') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ram_slot_2: checked ? true : false
                }
            };
        }
        if (value === 'ram_slot_3') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ram_slot_3: checked ? true : false
                }
            };
        }
        if (value === 'ram_slot_4') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ram_slot_4: checked ? true : false
                }
            };
        }
        if (value === 'ram_slot_5') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ram_slot_5: checked ? true : false
                }
            };
        }
        if (value === 'ram_slot_6') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ram_slot_6: checked ? true : false
                }
            };
        }
        if (value === 'ram_slot_7') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ram_slot_7: checked ? true : false
                }
            };
        }
        if (value === 'ram_slot_8') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ram_slot_8: checked ? true : false
                }
            };
        }
        if (value === 'ram_slot_9') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ram_slot_9: checked ? true : false
                }
            };
        }
        if (value === 'ram_slot_10') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    ram_slot_10: checked ? true : false
                }
            };
        }
        if (value === 'rack_number') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    rack_number: checked ? true : false
                }
            };
        }
        if (value === 'warranty_status') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    warranty_status: checked ? true : false
                }
            };
        }
        if (value === 'warranty_start_date') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    warranty_start_date: checked ? true : false
                }
            };
        }
        if (value === 'warranty_end_date') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    warranty_end_date: checked ? true : false
                }
            };
        }
        if (value === 'warranty_remaining_days') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    warranty_remaining_days: checked ? true : false
                }
            };
        }
        if (value === 'vendor_name') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    vendor_name: checked ? true : false
                }
            };
        }
        if (value === 'usable_space_details') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    usable_space_details: checked ? true : false
                }
            };
        }
        if (value === 'user') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    user: checked ? true : false
                }
            };
        }
        if (value === 'created_on') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    created_on: checked ? true : false
                }
            };
        }
        if (value === 'created_by') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    created_by: checked ? true : false
                }
            };
        }
        if (value === 'created_id') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    created_id: checked ? true : false
                }
            };
        }
        if (value === 'last_update_on') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    last_update_on: checked ? true : false
                }
            };
        }
        if (value === 'last_update_by') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    last_update_by: checked ? true : false
                }
            };
        }
        if (value === 'last_update_id') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    last_update_id: checked ? true : false
                }
            };
        }
        if (value === 'admin_by') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    admin_by: checked ? true : false
                }
            };
        }
        if (value === 'comment') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    comment: checked ? true : false
                }
            };
        }
        if (value === 'configuration_description') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    configuration_description: checked ? true : false
                }
            };
        }
        if (value === 'remarks') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    remarks: checked ? true : false
                }
            };
        }
        if (value === 'employee_id') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    employee_id: checked ? true : false
                }
            };
        }
        if (value === 'employee_email') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    employee_email: checked ? true : false
                }
            };
        }
        if (value === 'employee_work') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    employee_work: checked ? true : false
                }
            };
        }
        if (value === 'permission') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    permission: checked ? true : false
                }
            };
        }
        if (value === 'component_name') {
            obj = {
                ...obj,
                asset_fields: setupfieldAsset,
                sufAsset: {
                    ...obj.sufAsset,
                    component_name: checked ? true : false
                }
            };
        }
        // #endregion

        setSelectedRow(obj);

        const apiEndPoint = EndPoints.DEVICETYPE.UPDATE_SETUPFIELD_ASSET;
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

    return (
        <div>
            <CommonTanStackReactTable ColumnOrder={columnOrder} GridData={masGridData} ColumnDetail={columnDetail} ></CommonTanStackReactTable>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div>
    );
}

export default SetupFieldAsset;