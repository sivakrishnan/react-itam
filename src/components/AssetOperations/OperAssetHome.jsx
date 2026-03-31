import * as React from 'react';
import { useEffect, useState } from 'react';
import axiosClient from '../Common/AxiosClient';
import { EndPoints } from "../Common/EndPoints";
import PropTypes from 'prop-types';
import { useLocation, useNavigate, useParams } from "react-router-dom";
import OperAssetForm from './OperAssetForm';
import OperAssetHistory from './OperAssetHistory';
import OperAddAsset from './OperAddAsset';
import { Paper, Typography, Tabs, Tab, Box } from '@mui/material';

function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;
    const { assetId, pageType } = useParams();

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 0.5 }}>{children}</Box>}
        </div>
    );
}

CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
};

function a11yProps(index) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

export function OperAssetHome() {
    const { assetId, pageType } = useParams();
    console.log('assetId: ', assetId);
    console.log('pageType: ', pageType);
    const [value, setValue] = React.useState(0);

    const { user_id, login_id, designation } = JSON.parse(localStorage.getItem("userData"));
    const [assetStatusId, setAssetStatusId] = useState(0);

    const tabsConfig = [
        {
            label: "FORM", component: <OperAssetForm />,
            show: !((pageType.toLowerCase() === 'approval' && assetStatusId === 3 && designation.toLowerCase() === 'manager')
                ||
                (pageType.toLowerCase() === 'editapproval' && assetStatusId === 6 && (designation.toLowerCase() === 'manager' || designation.toLowerCase() === 'admin'))
            )
        },
        {
            label: "FORM Edit", component: <OperAddAsset />,
            show: (pageType.toLowerCase() === 'approval' && assetStatusId === 3 && designation.toLowerCase() === 'manager')
                ||
                (pageType.toLowerCase() === 'editapproval' && assetStatusId === 6 && (designation.toLowerCase() === 'manager' || designation.toLowerCase() === 'admin'))
        },
        { label: "HISTORY", component: <OperAssetHistory />, show: true }
    ];

    const visibleTabs = tabsConfig.filter(tab => tab.show);

    useEffect(() => {
        fetchData();
        //console.log('data:', initialControls);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [assetId]);

    const fetchData = () => {

        if (assetId > 0) {
            axiosClient.post(EndPoints.ADD_ASSET.GET_CONTROL_ONLOAD, assetId)
                .then((res) => {
                    const statusId = res.data.asset.assetData.asset_status;
                    setAssetStatusId(statusId);
                })
                .catch((err) => console.error(err));
        }
    };

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <>
            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                        {/* LEFT SIDE */}
                        <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                            Modify Asset
                        </Typography>

                        {/* RIGHT SIDE */}
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>

                            <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                                Asset / Modify Asset
                            </Typography>
                        </Box>
                    </Box>
                </Paper>
            </Box>
            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Box sx={{ width: '100%', p: '0.25' }}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                                {visibleTabs.map((tab, index) => (
                                    <Tab key={index} label={tab.label} {...a11yProps(index)} />
                                ))}
                            </Tabs>
                        </Box>
                        {visibleTabs.map((tab, index) => (
                            <CustomTabPanel sx={{ width: '100%', p: '0.25' }} key={index} value={value} index={index}>
                                {tab.component}
                            </CustomTabPanel>
                        ))}
                    </Box>
                </Paper>
            </Box>
        </>
    );
}

export default OperAssetHome;