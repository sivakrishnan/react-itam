import React, { useEffect, useState } from "react";
import {
    AppBar,
    Toolbar,
    Button,
    Menu,
    MenuItem,
    Box,
    Typography,
    Grid,
    Drawer,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useAuthProvider } from "./Auth";
import { MenuVisibility } from "./Models/MenuVisibility";
import { mapMenuRole } from "./Data/MenuRoleMapping";

function Navbar() {

    const [anchorElMaster, setAnchorElMaster] = useState(null);
    const [anchorElOperation, setAnchorElOperation] = useState(null);
    const [anchorElReports, setAnchorElReports] = useState(null);
    const [anchorElManageUser, setAnchorElManageUser] = useState(null);
    const [menuVisibility, setMenuVisibility] = useState(MenuVisibility);
    const [themeColor, setThemeColor] = useState("#179642ff");

    // const { designation } = JSON.parse(localStorage.getItem("userData"));
    const storedUser = localStorage.getItem("userData");
    const designation = storedUser ? JSON.parse(storedUser).designation : null;
    const color = storedUser ? JSON.parse(storedUser).color : null;
    const asset_upload = storedUser ? JSON.parse(storedUser).asset_upload : 0;

    //console.log("designation", designation);
    const { user } = useAuthProvider();

    useEffect(() => {
        setMenuVisibility({
            menu_Dashboard: mapMenuRole.find(x => x.menuName.toLowerCase() === 'dashboard')?.accessableRole.includes(designation?.toLowerCase()),
            menu_ManageSetting: mapMenuRole.find(x => x.menuName.toLowerCase() === 'managesetting')?.accessableRole.includes(designation?.toLowerCase()),
            menu_AssetOperation: mapMenuRole.find(x => x.menuName.toLowerCase() === 'assetoperation')?.accessableRole.includes(designation?.toLowerCase()),
            menu_Report: mapMenuRole.find(x => x.menuName.toLowerCase() === 'report')?.accessableRole.includes(designation?.toLowerCase()),
            menu_ManageUser: mapMenuRole.find(x => x.menuName.toLowerCase() === 'manageuser')?.accessableRole.includes(designation?.toLowerCase()),
        });
        setThemeColor(color);
    }, [designation, themeColor]);

    // Master Menu
    const handleMasterOpen = (event) => setAnchorElMaster(event.currentTarget);
    const handleMasterClose = () => setAnchorElMaster(null);

    // Operation Menu
    const handleOperationOpen = (event) => setAnchorElOperation(event.currentTarget);
    const handleOperationClose = () => setAnchorElOperation(null);

    // Reports Menu
    const handleReportsOpen = (event) => setAnchorElReports(event.currentTarget);
    const handleReportsClose = () => setAnchorElReports(null);

    // Manage User Settings Menu
    const handleManageUserOpen = (event) => setAnchorElManageUser(event.currentTarget);
    const handleManageUserClose = () => setAnchorElManageUser(null);

    // Menu items for Master
    const masterItemsFirstColumn = [
        { name: "Manage Employee Work", link: "/employeework" },
        { name: "Manage Area", link: "/area" },
        { name: "Manage Hard Disk Size", link: "/harddisksize" },
        { name: "Manage RAM", link: "/ram" },
        { name: "Manage Team", link: "/team" },
        { name: "Manage Warranty Status", link: "/warrantystatus" },
        { name: "Manage Dashboard Fields SetUp", link: "/setupfielddashboard" },
    ];
    const masterItemsSecondColumn = [
        { name: "Manage Location", link: "/location" },
        { name: "Manage Asset Location Category", link: "/assetlocationcategory" },
        { name: "Manage Asset Location Type", link: "/assetlocationtype" },
        { name: "Manage Asset Specific Location", link: "/assetspecificlocation" },
        { name: "Mannage Model Type", link: "/modeltype" },
        { name: "Manage Network Equiment", link: "/networkequiment" },
    ];
    const masterItemsThirdColumn = [
        { name: "Manage Asset Field Setup", link: "/setupfieldasset" },
        { name: "Manage Device Type", link: "/devicetype" },
        { name: "Manage Make Type", link: "/maketype" },
        { name: "Manage Status", link: "/status" },
        { name: "Manage Vendor Name", link: "/vendorname" },
        { name: "Manage Report Fields SetUp", link: "/setupfieldreport" },
    ];


    const operationItemsFirstColumn = [
        { name: "Add Asset", link: "/addasset" },
        asset_upload == 1 && { name: "Asset Upload", link: "/addassetbulkupload" },
        { name: "Asset For Approval Queue", link: "/assetqueue/approval" },
        { name: "Asset Approved Queue", link: "/assetqueue/approved" },
        { name: "Asset Trash Queue", link: "/assetqueue/trash" },
    ].filter(Boolean);
    const operationItemsSecondColumn = [
        { name: "Add Movement - Workstation", link: "/moveasset" },
        { name: "Add Movement", link: "/" },
        { name: "Movement Approval Queue", link: "/moveassetqueue/approval" },
        { name: "Movement Approved Queue", link: "/moveassetqueue/approved" },
        // { name: "Movement Trash Queue", link: "/" },
    ];

    const reportItemsFirstColumn = [
        { name: "Daily Report", link: "/reportassetdaily" },
        { name: "Weekly Report", link: "/reportassetweekly" },
        { name: "Monthly/Date Range Report", link: "/reportassetmonthly" },
        // { name: "Movement Daily Report", link: "/reportmovementdaily" },
        // { name: "Movement Weekly Report", link: "/reportmovementweekly" },
        // { name: "Movement Monthly/Date Range", link: "/reportmovementmonthly" },
    ];

    const manageuserItemsFirstColumn = [
        { name: "Manage User List", link: "/manageuser" },
        { name: "Manage User - Profile Picture", link: "/manageuser/profilepic" },
    ];

    const columns = [masterItemsFirstColumn, masterItemsSecondColumn, masterItemsThirdColumn];
    //const columnsOperation = [operationItemsFirstColumn, operationItemsSecondColumn];
    const columnsOperation = [operationItemsFirstColumn];
    const columnsReports = [reportItemsFirstColumn];
    const columnsManageUser = [manageuserItemsFirstColumn];
    const drawerWidth = 240;
    return (

        <AppBar position="fixed" sx={{ backgroundColor: themeColor, mt: 8 }}>
            {/* // <Drawer
        //     variant="permanent"
        //     sx={{
        //         width: drawerWidth,
        //         flexShrink: 0,
        //         [`& .MuiDrawer-paper`]: {
        //             width: drawerWidth,
        //             boxSizing: 'border-box',
        //             mt: 8
        //         },
        //     }}
        // > */}
            <Toolbar sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                {/* <Typography variant="h6">SNOW Workflow Reporting</Typography> */}

                <Box>
                    {
                        menuVisibility.menu_Dashboard &&
                        (
                            <Button color="inherit" size="small" sx={{ textTransform: "none" }} component={Link} to="/dashboard" >
                                Dashboard
                            </Button>
                        )
                    }

                    {/* Master Menu */}
                    {
                        menuVisibility.menu_ManageSetting &&
                        (
                            <>
                                <Button color="inherit" size="small" sx={{ textTransform: "none" }} onClick={handleMasterOpen}>
                                    Manage Setting ▾
                                </Button>
                                <Menu
                                    anchorEl={anchorElMaster}
                                    open={Boolean(anchorElMaster)}
                                    onClose={handleMasterClose}
                                    MenuListProps={{
                                        sx: {
                                            padding: 1,
                                            width: 700, // adjust menu width
                                        },
                                    }}
                                >
                                    <Grid container spacing={1}>
                                        {columns.map((col, i) => (
                                            <Grid item xs={4} key={i}>
                                                {col.map((item, idx) => (
                                                    <MenuItem key={idx} component={Link} to={item.link} onClick={handleMasterClose}
                                                        sx={{ whiteSpace: "nowrap", py: 0.6, px: 1, fontSize: "0.85rem" }}>
                                                        {item.name}
                                                    </MenuItem>
                                                ))}
                                            </Grid>
                                        ))}
                                    </Grid>
                                </Menu>
                            </>
                        )
                    }

                    {/* Operations Menu */}
                    {
                        menuVisibility.menu_AssetOperation &&
                        (
                            <>
                                <Button color="inherit" size="small" sx={{ textTransform: "none" }} onClick={handleOperationOpen}>
                                    Asset Operations ▾
                                </Button>
                                <Menu
                                    anchorEl={anchorElOperation}
                                    open={Boolean(anchorElOperation)}
                                    onClose={handleOperationClose}
                                    MenuListProps={{
                                        sx: {
                                            padding: 1,
                                            width: 225, // adjust menu width
                                        },
                                    }}
                                >
                                    <Grid container spacing={1}>
                                        {columnsOperation.map((col, i) => (
                                            <Grid item xs={4} key={i}>
                                                {col.map((item, idx) => (
                                                    <MenuItem key={idx} component={Link} to={item.link} onClick={handleOperationClose}
                                                        sx={{ whiteSpace: "nowrap", py: 0.6, px: 1, fontSize: "0.85rem" }}>
                                                        {item.name}
                                                    </MenuItem>
                                                ))}
                                            </Grid>
                                        ))}
                                    </Grid>
                                </Menu>
                            </>
                        )
                    }

                    {/* Reports Menu */}
                    {
                        menuVisibility.menu_Report &&
                        (
                            <>
                                <Button color="inherit" size="small" sx={{ textTransform: "none" }} onClick={handleReportsOpen}>
                                    Reports ▾
                                </Button>
                                <Menu
                                    anchorEl={anchorElReports}
                                    open={Boolean(anchorElReports)}
                                    onClose={handleReportsClose}
                                    MenuListProps={{
                                        sx: {
                                            padding: 1,
                                            width: 250, // adjust menu width
                                        },
                                    }}
                                >
                                    <Grid container spacing={1}>
                                        {columnsReports.map((col, i) => (
                                            <Grid item xs={4} key={i}>
                                                {col.map((item, idx) => (
                                                    <MenuItem key={idx} component={Link} to={item.link} onClick={handleReportsClose}
                                                        sx={{ whiteSpace: "nowrap", py: 0.6, px: 1, fontSize: "0.85rem" }}>
                                                        {item.name}
                                                    </MenuItem>
                                                ))}
                                            </Grid>
                                        ))}
                                    </Grid>
                                </Menu>
                            </>
                        )
                    }

                    {/* Manage User Setting */}
                    {
                        menuVisibility.menu_ManageUser &&
                        (
                            <>
                                <Button color="inherit" size="small" sx={{ textTransform: "none" }} onClick={handleManageUserOpen}>
                                    Manage User ▾
                                </Button>
                                <Menu
                                    anchorEl={anchorElManageUser}
                                    open={Boolean(anchorElManageUser)}
                                    onClose={handleManageUserClose}
                                    MenuListProps={{
                                        sx: {
                                            padding: 1,
                                            width: 225, // adjust menu width
                                        },
                                    }}
                                >
                                    <Grid container spacing={1}>
                                        {columnsManageUser.map((col, i) => (
                                            <Grid item xs={4} key={i}>
                                                {col.map((item, idx) => (
                                                    <MenuItem key={idx} component={Link} to={item.link} onClick={handleManageUserClose}
                                                        sx={{ whiteSpace: "nowrap", py: 0.6, px: 1, fontSize: "0.85rem" }}>
                                                        {item.name}
                                                    </MenuItem>
                                                ))}
                                            </Grid>
                                        ))}
                                    </Grid>
                                </Menu>
                            </>
                        )
                    }

                </Box>
            </Toolbar>
        </AppBar>
        // </Drawer>
    );
}

export default Navbar;