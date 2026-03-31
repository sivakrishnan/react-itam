import React from 'react';
import { useEffect, useState } from 'react';
import axiosClient from '../Common/AxiosClient';
import { EndPoints } from "../Common/EndPoints";
import ITAMSnackbar from '../Common/ITAMSnackbar';
import { useParams } from "react-router-dom";
import { useLocation, useNavigate } from "react-router-dom";
import { createColumnHelper } from '@tanstack/react-table';
import CommonTanStackReactTable from '../CommonReactTableStructure/CommonTanStackReactTable';
import { ColumnFormatterMap } from '../Common/ColumnFormatterMap';
import { Typography } from '@mui/material';

function OperAssetHistory() {

    const columnHelper = createColumnHelper();

    const { assetId: routerAssetId, pageType: routerPageType } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const InitialData = [];

    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);

    const [assetId, setAssetId] = useState(0);
    const [pageType, setPageType] = useState("");
    const [initialValues, setInitialValues] = useState(InitialData);

    useEffect(() => {
        if (routerAssetId) setAssetId(routerAssetId);
        if (routerPageType) {
            console.log('routerPageType:', routerPageType);
            setPageType(routerPageType);
        }
    }, [routerAssetId, routerPageType]);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    useEffect(() => {
        console.log('assetId', assetId);
        if (assetId > 0)
            fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [assetId]);

    const fetchData = async () => {
        const endPoints = `${EndPoints.ADD_ASSET.GET_ASSET_HISTORY_BYID}`;
        axiosClient.post(endPoints, assetId)
            .then((res) => {
                console.log(res.data.data);
                setColumnOrder(res.data.schemaDetails.map(x => x.accessorKey));
                let items = res.data.data.sort((a, b) => b.his_id - a.his_id);
                console.log('items: ', items);
                setmasGridData(items);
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
                                    cell: ({ getValue, row }) =>
                                        ColumnFormatterMap[col.formatter]?.(getValue(), row.original.statusId) ?? getValue()
                                };
                            }
                            return col;
                        })
                    ]);
            })
            .catch((err) => console.error(err));
    };

    const handleBack = () => {
        navigate(`/setupfieldreport`);
    };

    return (
        <div>
            <Typography>Asset Modification History</Typography>

            <CommonTanStackReactTable ColumnOrder={columnOrder} GridData={masGridData} ColumnDetail={columnDetail} ></CommonTanStackReactTable>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div>
    );
}

export default OperAssetHistory;