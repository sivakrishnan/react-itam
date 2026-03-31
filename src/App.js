import React from 'react';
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
import SetupFieldDashboard from './components/Setup/SetupFieldDashboard';
import OperAddAsset from './components/AssetOperations/OperAddAsset';
import SetupFieldDashboardSelect from './components/Setup/SetupFieldDashboardSelect';
import SetupFieldReportSelect from './components/Setup/SetupFieldReportSelect';
import OperAddAssetBulk from './components/AssetOperations/OperAddAssetBulk';
import OperAssetForm from './components/AssetOperations/OperAssetForm';
import OperAssetHome from './components/AssetOperations/OperAssetHome';
import ManageUser from './components/ManageUsers/ManageUser';
import OperAssetHistory from './components/AssetOperations/OperAssetHistory';
import OperAssetQueue from './components/AssetOperations/OperAssetQueue';
import ReportsAssetDaily from './components/Reports/ReportsAssetDaily';
import ReportsAssetWeekly from './components/Reports/ReportsAssetWeekly';
import ReportsAssetMonthlyDateRange from './components/Reports/ReportsAssetMonthlyDateRange';
import ReportsMovementMonthlyDateRange from './components/Reports/ReportsMovementMonthlyDateRange';
import ReportsMovementWeekly from './components/Reports/ReportsMovementWeekly';
import ReportsMovementDaily from './components/Reports/ReportsMovementDaily';
import ManageUserSettings from './components/ManageUsers/ManageUserSettings';

function App() {
  return (
    <AuthProvider>
      {/* <div className="App">
        <CommonReactTable></CommonReactTable>
      </div> */}
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element={<Login></Login>}></Route>

        <Route path='/employeework' element={<MasEmployeeWorks></MasEmployeeWorks>}></Route>
        <Route path='/area' element={<MasArea></MasArea>}></Route>
        <Route path='/harddisksize' element={<MasHardDiskSize></MasHardDiskSize>}></Route>
        <Route path='/ram' element={<MasRAM></MasRAM>}></Route>
        <Route path='/team' element={<MasTeam></MasTeam>}></Route>
        <Route path='/warrantystatus' element={<MasWarrantyStatus></MasWarrantyStatus>}></Route>
        <Route path='/setupfielddashboard' element={<SetupFieldDashboard></SetupFieldDashboard>}></Route>
        <Route path='/setupfielddashboardselect/:devId/:deviceType' element={<SetupFieldDashboardSelect></SetupFieldDashboardSelect>}></Route>

        <Route path='/location' element={<MasLocation></MasLocation>}></Route>
        <Route path='/assetlocationcategory' element={<MasAssetLocationCategory></MasAssetLocationCategory>}></Route>
        <Route path='/assetlocationtype' element={<MasAssetLocationType></MasAssetLocationType>}></Route>
        <Route path='/assetspecificlocation' element={<MasAssetSpecificLocation></MasAssetSpecificLocation>}></Route>
        <Route path='/modeltype' element={<MasModelType></MasModelType>}></Route>
        <Route path='/networkequiment' element={<MasNetworkEquiment></MasNetworkEquiment>}></Route>

        <Route path='/setupfieldasset' element={<SetupFieldAsset></SetupFieldAsset>}></Route>
        <Route path='/devicetype' element={<MasDeviceType></MasDeviceType>}></Route>
        <Route path='/maketype' element={<MasMakeType></MasMakeType>}></Route>
        <Route path='/status' element={<MasStatus></MasStatus>}></Route>
        <Route path='/vendorname' element={<MasVendorName></MasVendorName>}></Route>
        <Route path='/setupfieldreport' element={<SetupFieldReport></SetupFieldReport>}></Route>
        <Route path='/setupfieldreportselect/:devId/:deviceType' element={<SetupFieldReportSelect></SetupFieldReportSelect>}></Route>

        <Route path='/addasset' element={<OperAddAsset></OperAddAsset>}></Route>
        <Route path='/addasset/:assetId' element={<OperAddAsset></OperAddAsset>}></Route>
        <Route path='/addassetbulkupload' element={<OperAddAssetBulk></OperAddAssetBulk>}></Route>
        <Route path='/assethome/:assetId/:pageType' element={<OperAssetHome></OperAssetHome>}></Route>
        <Route path='/assetform/:assetId/:pageType' element={<OperAssetForm></OperAssetForm>}></Route>
        <Route path='/assethistory/:assetId/:pageType' element={<OperAssetHistory></OperAssetHistory>}></Route>
        <Route path='/assetqueue/:pageType' element={<OperAssetQueue></OperAssetQueue>}></Route>

        <Route path='/reportassetdaily' element={<ReportsAssetDaily></ReportsAssetDaily>}></Route>
        <Route path='/reportassetweekly' element={<ReportsAssetWeekly></ReportsAssetWeekly>}></Route>
        <Route path='/reportassetmonthly' element={<ReportsAssetMonthlyDateRange></ReportsAssetMonthlyDateRange>}></Route>
        <Route path='/reportmovementdaily' element={<ReportsMovementDaily></ReportsMovementDaily>}></Route>
        <Route path='/reportmovementweekly' element={<ReportsMovementWeekly></ReportsMovementWeekly>}></Route>
        <Route path='/reportmovementmonthly' element={<ReportsMovementMonthlyDateRange></ReportsMovementMonthlyDateRange>}></Route>

        <Route path='/manageuser' element={<ManageUser></ManageUser>}></Route>
        <Route path='/manageuser/profilepic' element={<ManageUserSettings></ManageUserSettings>}></Route>


      </Routes>
    </AuthProvider>

  );
}

export default App;
