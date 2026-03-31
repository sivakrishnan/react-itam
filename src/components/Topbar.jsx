import { AppBar, Box, Button, Toolbar, IconButton, Typography, Menu, Container, Avatar, Tooltip, MenuItem, Chip } from "@mui/material";
import React, { useState } from "react";
import MenuIcon from '@mui/icons-material/Menu';
import AdbIcon from '@mui/icons-material/Adb';
import { useNavigate } from "react-router-dom";
import { API_STATIC_FOLDER_USERPROFILEIMAGE, EndPoints } from "./Common/EndPoints";
import InventoryIcon from '@mui/icons-material/Inventory';

import NotificationsIcon from '@mui/icons-material/Notifications';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import CancelIcon from '@mui/icons-material/Cancel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import AutorenewIcon from '@mui/icons-material/Autorenew';

import { ListItemIcon, ListItemText } from '@mui/material';
import { assetStatus } from "./Data/AssetStatus";
import axiosClient from "./Common/AxiosClient";

const pages = ['Products', 'Pricing', 'Blog'];
const settings = ['Profile Settings', 'Logout'];

function Topbar() {
    const navigate = useNavigate();
    const { img_name, full_name } = JSON.parse(localStorage.getItem("userData"));

    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);
    const [assetStatusCount, setAssetStatusCount] = useState(null);

    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleLogoClick = () => {
        navigate(`/dashboard`);
    }

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    const handleMenuClick = (setting) => {
        if (setting === "Profile Settings") {
            navigate("/manageuser/profilepic");
        }

        if (setting === "Logout") {
            handleLogout();
        }

        handleCloseUserMenu();
    };

    const handleLogout = () => {
        localStorage.removeItem("userData");
        navigate("/");
    };

    const [anchorElNotif, setAnchorElNotif] = React.useState(null);

    const handleOpenNotifMenu = (event) => {
        setAnchorElNotif(event.currentTarget);

        getAssetStatusCount()
    };

    const handleCloseNotifMenu = () => {
        setAnchorElNotif(null);
    };

    const getStatusIcon = (statusName) => {
        switch (statusName) {
            case "Approval Pending":
                return <PendingActionsIcon fontSize="small" />;
            case "WIP":
                return <AutorenewIcon fontSize="small" />;
            case "Declined":
                return <CancelIcon fontSize="small" />;
            case "Approved":
                return <CheckCircleIcon fontSize="small" />;
            case "Trash":
                return <DeleteIcon fontSize="small" />;
            default:
                return <NotificationsIcon fontSize="small" />;
        }
    };

    const getAssetStatusCount = () => {
        const apiEndPoint = EndPoints.ADD_ASSET.GET_ASSETSTATUS_COUNT;
        axiosClient
            .post(apiEndPoint)
            .then((res) => {
                if (res.data.isSuccess) {
                    if (res.data.isSuccess) {
                        if (res.data.isValid) {
                            setAssetStatusCount(res.data.data);
                            console.log(res.data.data);
                        }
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

    const handleStatusClick = (status) => {
        let assetStatusId = status.assetStatusId;
        if (assetStatusId === 1)
            navigate(`/assetqueue/approval`);
        if (assetStatusId === 2)
            navigate(`/assetqueue/approval`);
        if (assetStatusId === 3)
            navigate(`/assetqueue/approval`);
        if (assetStatusId === 4)
            navigate(`/assetqueue/approval`);
        if (assetStatusId === 5)
            navigate(`/assetqueue/trash`);
        if (assetStatusId === 6)
            navigate(`/assetqueue/Approved`);
        handleCloseNotifMenu();
    };

    return (

        <AppBar position="fixed" sx={{ backgroundColor: "#1e293b", zIndex: 1201 }}>
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    {/* <InventoryIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} onClick={() => { handleLogoClick() }} href="/dashboard" /> */}
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="/dashboard"
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.3rem',
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        ITAM
                    </Typography>

                    <Box sx={{ ml: 'auto' }}>
                        <IconButton size="small" sx={{ mr: 2 }}>
                            <Typography sx={{ color: 'white' }}>Welcome {full_name}</Typography>
                        </IconButton>
                        <IconButton size="small" sx={{ mr: 2 }} color="error" onClick={handleOpenNotifMenu}>
                            <NotificationsIcon />
                        </IconButton>

                        {/* 📋 Notification Dropdown */}
                        <Menu
                            anchorEl={anchorElNotif}
                            open={Boolean(anchorElNotif)}
                            onClose={handleCloseNotifMenu}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'right',
                            }}
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                        >

                            {assetStatus.map((status) => (
                                <MenuItem
                                    key={status.assetStatusId}
                                    onClick={() => handleStatusClick(status)}
                                >
                                    <ListItemIcon sx={{ color: status.assetStatusColor }}>
                                        {getStatusIcon(status.assetStatusName)}
                                    </ListItemIcon>

                                    <ListItemText
                                        primary={
                                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                                <Typography>
                                                    {status.notifyMenuName}
                                                </Typography>

                                                <Chip
                                                    label={
                                                        assetStatusCount?.find(
                                                            x => x.assetStatusId === status.assetStatusId
                                                        )?.assetCount || 0
                                                    }
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: "red",
                                                        color: "white",
                                                        fontWeight: "bold",
                                                        minWidth: 32
                                                    }}
                                                />
                                            </Box>
                                        }
                                        secondary={status.notifyStatusDescription}
                                    />
                                </MenuItem>
                            ))}

                        </Menu>

                        <IconButton onClick={handleOpenUserMenu} size="small" sx={{ p: 0 }}>
                            <Avatar src={`${API_STATIC_FOLDER_USERPROFILEIMAGE}/${img_name == null || img_name == '' ? 'no_user_image.png' : img_name}`} />
                        </IconButton>

                        <Menu
                            sx={{ mt: '45px' }}
                            id="menu-appbar"
                            anchorEl={anchorElUser}
                            anchorOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            open={Boolean(anchorElUser)}
                            onClose={handleCloseUserMenu}
                        >
                            {settings.map((setting) => (
                                <MenuItem key={setting} onClick={() => handleMenuClick(setting)}>
                                    <Typography sx={{ textAlign: 'center' }}>{setting}</Typography>
                                </MenuItem>
                            ))}
                        </Menu>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}

export default Topbar;