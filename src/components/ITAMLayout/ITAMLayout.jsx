import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import { Box } from "@mui/material";
import Topbar from "../Topbar";

const drawerWidth = 240;
const MainLayout = () => {
    return (
        <>

            <Topbar />
            <Navbar />

            <Box sx={{ marginTop: 14, width: '100%' }}>
                <Outlet />
            </Box>
        </>
    );
    // return (
    //     <Box sx={{ display: "flex" }}>

    //         {/* Topbar */}
    //         <Topbar />

    //         {/* Sidebar */}
    //         <Navbar />

    //         {/* Main Content */}
    //         <Box
    //             component="main"
    //             sx={{
    //                 flexGrow: 1,
    //                 p: 3,
    //                 mt: 8, // height of AppBar
    //                 ml: `${drawerWidth}px`, // width of Drawer
    //             }}
    //         >
    //             <Outlet />
    //         </Box>

    //     </Box>
    // );
};

export default MainLayout;