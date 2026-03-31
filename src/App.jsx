import React, { useState } from 'react';
import ITAMSnackbar from './components/Common/ITAMSnackbar';
import "@fontsource/rubik";
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import { AuthProvider } from './components/Auth';
import Navbar from './components/Navbar';

import MasArea from './components/Master/MasArea';

import MasRAM from './components/Master/MasRAM';
import MasStatus from './components/Master/MasStatus';
import MasTeam from './components/Master/MasTeam';
import MasHardDiskSize from './components/Master/MasHardDiskSize';
import MasLocation from './components/Master/MasLocation';
import MasModelType from './components/Master/MasModelType';
import MasWarrantyStatus from './components/Master/MasWarrantyStatus';
import MasMakeType from './components/Master/MasMakeType';
import MasVendorName from './components/Master/MasVendorName';
import MasNetworkEquiment from './components/Master/MasNetworkEquiment';
import MasEmployeeWorks from './components/Master/MasEmployeeWorks';
import MasDeviceType from './components/Master/MasDeviceType';
import MasAssetLocationCategory from './components/Master/MasAssetLocationCategory';
import MasAssetLocationType from './components/Master/MasAssetLocationType';
import MasAssetSpecificLocation from './components/Master/MasAssetSpecificLocation';

import SetupFieldAsset from './components/Setup/SetupFieldAsset';
import SetupFieldReport from './components/Setup/SetupFieldReport';
import SetupFieldReportSelect from './components/Setup/SetupFieldReportSelect';
import SetupFieldDashboard from './components/Setup/SetupFieldDashboard';
import SetupFieldDashboardSelect from './components/Setup/SetupFieldDashboardSelect';

import OperAddAsset from './components/AssetOperations/OperAddAsset';
import OperAddAssetBulk from './components/AssetOperations/OperAddAssetBulk';
import OperAssetForm from './components/AssetOperations/OperAssetForm';
import OperAssetHome from './components/AssetOperations/OperAssetHome';

import OperAssetHistory from './components/AssetOperations/OperAssetHistory';
import OperAssetQueue from './components/AssetOperations/OperAssetQueue';
import ReportsAssetDaily from './components/Reports/ReportsAssetDaily';
import ReportsAssetWeekly from './components/Reports/ReportsAssetWeekly';
import ReportsAssetMonthlyDateRange from './components/Reports/ReportsAssetMonthlyDateRange';
import ReportsMovementMonthlyDateRange from './components/Reports/ReportsMovementMonthlyDateRange';
import ReportsMovementWeekly from './components/Reports/ReportsMovementWeekly';
import ReportsMovementDaily from './components/Reports/ReportsMovementDaily';
import ManageUserSettings from './components/ManageUsers/ManageUserSettings';
import ManageUser from './components/ManageUsers/ManageUser';

import Dashboard from './components/Dashboard';

import './App.css'
import MainLayout from './components/ITAMLayout/ITAMLayout';
import { CssBaseline, ThemeProvider } from '@mui/material';
import theme from './components/ITAMTheme';
import SsoAuthenticated from './components/SsoAuthenticated';
import SsoCallback from './components/SsoCallback';
import SSOException from './components/Exception/SSOException';
import SSOValidationError from './components/Exception/SSOValidationError';
import OperMoveAssetQueue from './components/AssetOperations/OperMoveAssetQueue';
import OperMoveAsset from './components/AssetOperations/OperMoveAsset';
import ProtectedRoute from './components/Utility/ProtectedRoute';
import Unauthorized from './components/Exception/Unauthorized';

function App() {
  // const [count, setCount] = useState(0)

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  const handleClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (


    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Routes>
          <Route path='/' element={<Login></Login>}></Route>
          <Route path='/ssoexception' element={<SSOException></SSOException>}></Route>
          <Route path='/ssovalidationerror' element={<SSOValidationError></SSOValidationError>}></Route>
          <Route path='/unauthorized' element={<Unauthorized></Unauthorized>}></Route>
          <Route path='/ssoauthendicate' element={<SsoAuthenticated></SsoAuthenticated>}></Route>

          <Route element={<MainLayout />}>

            {/* Dashboard */}
            <Route element={<ProtectedRoute allowedRoles={["admin", "manager"]} />}>
              <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
            </Route>

            <Route path="/ssoauthenticate" element={<SsoAuthenticated />} />
            <Route path="/ssocallback" element={<SsoCallback />} />

            {/* Setting */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path='/employeework' element={<MasEmployeeWorks></MasEmployeeWorks>}></Route>
              <Route path='/area' element={<MasArea></MasArea>}></Route>
              <Route path='/harddisksize' element={<MasHardDiskSize></MasHardDiskSize>}></Route>
              <Route path='/ram' element={<MasRAM></MasRAM>}></Route>
              <Route path='/team' element={<MasTeam></MasTeam>}></Route>
              <Route path='/warrantystatus' element={<MasWarrantyStatus></MasWarrantyStatus>}></Route>

              <Route path='/location' element={<MasLocation></MasLocation>}></Route>
              <Route path='/assetlocationcategory' element={<MasAssetLocationCategory></MasAssetLocationCategory>}></Route>
              <Route path='/assetlocationtype' element={<MasAssetLocationType></MasAssetLocationType>}></Route>
              <Route path='/assetspecificlocation' element={<MasAssetSpecificLocation></MasAssetSpecificLocation>}></Route>
              <Route path='/modeltype' element={<MasModelType></MasModelType>}></Route>
              <Route path='/networkequiment' element={<MasNetworkEquiment></MasNetworkEquiment>}></Route>

              <Route path='/devicetype' element={<MasDeviceType></MasDeviceType>}></Route>
              <Route path='/maketype' element={<MasMakeType></MasMakeType>}></Route>
              <Route path='/status' element={<MasStatus></MasStatus>}></Route>
              <Route path='/vendorname' element={<MasVendorName></MasVendorName>}></Route>

              <Route path='/setupfieldasset' element={<SetupFieldAsset></SetupFieldAsset>}></Route>
              <Route path='/setupfieldreport' element={<SetupFieldReport></SetupFieldReport>}></Route>
              <Route path='/setupfieldreportselect/:devId/:deviceType' element={<SetupFieldReportSelect></SetupFieldReportSelect>}></Route>
              <Route path='/setupfielddashboard' element={<SetupFieldDashboard></SetupFieldDashboard>}></Route>
              <Route path='/setupfielddashboardselect/:devId/:deviceType' element={<SetupFieldDashboardSelect></SetupFieldDashboardSelect>}></Route>
            </Route>

            {/* Operation */}
            <Route element={<ProtectedRoute allowedRoles={["admin", "manager"]} />}>
              <Route path='/addasset' element={<OperAddAsset></OperAddAsset>}></Route>
              <Route path='/addasset/:assetId' element={<OperAddAsset></OperAddAsset>}></Route>
              <Route path='/addassetbulkupload' element={<OperAddAssetBulk></OperAddAssetBulk>}></Route>
              <Route path='/assethome/:assetId/:pageType' element={<OperAssetHome></OperAssetHome>}></Route>
              <Route path='/assetform/:assetId/:pageType' element={<OperAssetForm></OperAssetForm>}></Route>
              <Route path='/assethistory/:assetId/:pageType' element={<OperAssetHistory></OperAssetHistory>}></Route>
              <Route path='/assetqueue/:pageType' element={<OperAssetQueue></OperAssetQueue>}></Route>


              <Route path='/moveasset' element={<OperMoveAsset></OperMoveAsset>}></Route>
              <Route path='/moveassetqueue/:pageType' element={<OperMoveAssetQueue></OperMoveAssetQueue>}></Route>
            </Route>

            {/* Report */}
            <Route element={<ProtectedRoute allowedRoles={["admin", "finance_admin"]} />}>
              <Route path='/reportassetdaily' element={<ReportsAssetDaily></ReportsAssetDaily>}></Route>
              <Route path='/reportassetweekly' element={<ReportsAssetWeekly></ReportsAssetWeekly>}></Route>
              <Route path='/reportassetmonthly' element={<ReportsAssetMonthlyDateRange></ReportsAssetMonthlyDateRange>}></Route>
              <Route path='/reportmovementdaily' element={<ReportsMovementDaily></ReportsMovementDaily>}></Route>
              <Route path='/reportmovementweekly' element={<ReportsMovementWeekly></ReportsMovementWeekly>}></Route>
              <Route path='/reportmovementmonthly' element={<ReportsMovementMonthlyDateRange></ReportsMovementMonthlyDateRange>}></Route>
            </Route>
            <Route path='/manageuser' element={<ManageUser></ManageUser>}></Route>
            <Route path='/manageuser/profilepic' element={<ManageUserSettings></ManageUserSettings>}></Route>

          </Route>

        </Routes>

        <ITAMSnackbar
          open={snackbar.open}
          message={snackbar.message}
          severity={snackbar.severity}
          onClose={handleClose}
        />
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
