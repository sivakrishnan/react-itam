import * as Yup from "yup";


export const getValidationSchema = (availableControls = [], isRequiredControls = [], isWFH) => {
    return Yup.object({
        employee_work: Yup.string().required("Employee Work is required"),
        device_type: Yup.string().required("Device Type is required"),
        location: Yup.string().required("Location is required"),
        employee_id: (isWFH) && Yup.string().required("Employee ID is required"),
        asset_location_category: (!isWFH) && Yup.string().required("Location Category is required"),

        asset_location_type: (!isWFH) && Yup.lazy(() => {
            if (
                availableControls.includes("asset_location_type") &&
                isRequiredControls.includes("asset_location_type")
            ) {
                return Yup.string().required("Asset Location Type is required");
            }
            return Yup.string().nullable();
        }),
        asset_specific_location: (!isWFH) && Yup.lazy(() => {
            if (
                availableControls.includes("asset_specific_location") &&
                isRequiredControls.includes("asset_specific_location")
            ) {
                return Yup.string().required("Asset Specific Location is required");
            }
            return Yup.string().nullable();
        }),
        area: Yup.lazy(() => {
            if (
                availableControls.includes("area") &&
                isRequiredControls.includes("area")
            ) {
                return Yup.string().required("Area is required");
            }
            return Yup.string().nullable();
        }),
        make_type: Yup.lazy(() => {
            if (
                availableControls.includes("make_type") &&
                isRequiredControls.includes("make_type")
            ) {
                return Yup.string().required("Make Type is required");
            }
            return Yup.string().nullable();
        }),
        model_type: Yup.lazy(() => {
            if (
                availableControls.includes("model_type") &&
                isRequiredControls.includes("model_type")
            ) {
                return Yup.string().required("Model Type is required");
            }
            return Yup.string().nullable();
        }),
        network_equiment: Yup.lazy(() => {
            if (
                availableControls.includes("network_equiment") &&
                isRequiredControls.includes("network_equiment")
            ) {
                return Yup.string().required("Network Equiment is required");
            }
            return Yup.string().nullable();
        }),
        status: Yup.lazy(() => {
            if (
                availableControls.includes("status") &&
                isRequiredControls.includes("status")
            ) {
                return Yup.string().required("Status is required");
            }
            return Yup.string().nullable();
        }),
        team: Yup.lazy(() => {
            if (
                availableControls.includes("team") &&
                isRequiredControls.includes("team")
            ) {
                return Yup.string().required("Team is required");
            }
            return Yup.string().nullable();
        }),
        vendor_name: Yup.lazy(() => {
            if (
                availableControls.includes("vendor_name") &&
                isRequiredControls.includes("vendor_name")
            ) {
                return Yup.string().required("Vendor Name is required");
            }
            return Yup.string().nullable();
        }),
        warranty_status: Yup.lazy(() => {
            if (
                availableControls.includes("warranty_status") &&
                isRequiredControls.includes("warranty_status")
            ) {
                return Yup.string().required("Warranty Status is required");
            }
            return Yup.string().nullable();
        }),
        hard_disc_count_1: Yup.lazy(() => {
            if (
                availableControls.includes("hard_disc_count_1") &&
                isRequiredControls.includes("hard_disc_count_1")
            ) {
                return Yup.string().required("Hard Disc Count 1 is required");
            }
            return Yup.string().nullable();
        }),
        hard_disc_count_2: Yup.lazy(() => {
            if (
                availableControls.includes("hard_disc_count_2") &&
                isRequiredControls.includes("hard_disc_count_2")
            ) {
                return Yup.string().required("Hard Disc Count 2 is required");
            }
            return Yup.string().nullable();
        }),
        hard_disc_count_3: Yup.lazy(() => {
            if (
                availableControls.includes("hard_disc_count_3") &&
                isRequiredControls.includes("hard_disc_count_3")
            ) {
                return Yup.string().required("Hard Disc Count 3 is required");
            }
            return Yup.string().nullable();
        }),
        hard_disc_count_4: Yup.lazy(() => {
            if (
                availableControls.includes("hard_disc_count_4") &&
                isRequiredControls.includes("hard_disc_count_4")
            ) {
                return Yup.string().required("Hard Disc Count 4 is required");
            }
            return Yup.string().nullable();
        }),
        hard_disc_count_5: Yup.lazy(() => {
            if (
                availableControls.includes("hard_disc_count_5") &&
                isRequiredControls.includes("hard_disc_count_5")
            ) {
                return Yup.string().required("Hard Disc Count 5 is required");
            }
            return Yup.string().nullable();
        }),
        hard_disc_count_6: Yup.lazy(() => {
            if (
                availableControls.includes("hard_disc_count_6") &&
                isRequiredControls.includes("hard_disc_count_6")
            ) {
                return Yup.string().required("Hard Disc Count 6 is required");
            }
            return Yup.string().nullable();
        }),
        hard_disc_count_7: Yup.lazy(() => {
            if (
                availableControls.includes("hard_disc_count_7") &&
                isRequiredControls.includes("hard_disc_count_7")
            ) {
                return Yup.string().required("Hard Disc Count 7 is required");
            }
            return Yup.string().nullable();
        }),
        hard_disc_count_8: Yup.lazy(() => {
            if (
                availableControls.includes("hard_disc_count_8") &&
                isRequiredControls.includes("hard_disc_count_8")
            ) {
                return Yup.string().required("Hard Disc Count 8 is required");
            }
            return Yup.string().nullable();
        }),
        hard_disc_count_9: Yup.lazy(() => {
            if (
                availableControls.includes("hard_disc_count_9") &&
                isRequiredControls.includes("hard_disc_count_9")
            ) {
                return Yup.string().required("Hard Disc Count 9 is required");
            }
            return Yup.string().nullable();
        }),
        hard_disc_count_10: Yup.lazy(() => {
            if (
                availableControls.includes("hard_disc_count_10") &&
                isRequiredControls.includes("hard_disc_count_10")
            ) {
                return Yup.string().required("Hard Disc Count 10 is required");
            }
            return Yup.string().nullable();
        }),
        ram_slot_1: Yup.lazy(() => {
            if (
                availableControls.includes("ram_slot_1") &&
                isRequiredControls.includes("ram_slot_1")
            ) {
                return Yup.string().required("RAM Slot 1 is required");
            }
            return Yup.string().nullable();
        }),
        ram_slot_2: Yup.lazy(() => {
            if (
                availableControls.includes("ram_slot_2") &&
                isRequiredControls.includes("ram_slot_2")
            ) {
                return Yup.string().required("RAM Slot 2 is required");
            }
            return Yup.string().nullable();
        }),
        ram_slot_3: Yup.lazy(() => {
            if (
                availableControls.includes("ram_slot_3") &&
                isRequiredControls.includes("ram_slot_3")
            ) {
                return Yup.string().required("RAM Slot 3 is required");
            }
            return Yup.string().nullable();
        }),
        ram_slot_4: Yup.lazy(() => {
            if (
                availableControls.includes("ram_slot_4") &&
                isRequiredControls.includes("ram_slot_4")
            ) {
                return Yup.string().required("RAM Slot 4 is required");
            }
            return Yup.string().nullable();
        }),
        ram_slot_5: Yup.lazy(() => {
            if (
                availableControls.includes("ram_slot_5") &&
                isRequiredControls.includes("ram_slot_5")
            ) {
                return Yup.string().required("RAM Slot 5 is required");
            }
            return Yup.string().nullable();
        }),
        ram_slot_6: Yup.lazy(() => {
            if (
                availableControls.includes("ram_slot_6") &&
                isRequiredControls.includes("ram_slot_6")
            ) {
                return Yup.string().required("RAM Slot 6 is required");
            }
            return Yup.string().nullable();
        }),
        ram_slot_7: Yup.lazy(() => {
            if (
                availableControls.includes("ram_slot_7") &&
                isRequiredControls.includes("ram_slot_7")
            ) {
                return Yup.string().required("RAM Slot 7 is required");
            }
            return Yup.string().nullable();
        }),
        ram_slot_8: Yup.lazy(() => {
            if (
                availableControls.includes("ram_slot_8") &&
                isRequiredControls.includes("ram_slot_8")
            ) {
                return Yup.string().required("RAM Slot 8 is required");
            }
            return Yup.string().nullable();
        }),
        ram_slot_9: Yup.lazy(() => {
            if (
                availableControls.includes("ram_slot_9") &&
                isRequiredControls.includes("ram_slot_9")
            ) {
                return Yup.string().required("RAM Slot 9 is required");
            }
            return Yup.string().nullable();
        }),
        ram_slot_10: Yup.lazy(() => {
            if (
                availableControls.includes("ram_slot_10") &&
                isRequiredControls.includes("ram_slot_10")
            ) {
                return Yup.string().required("RAM Slot 10 is required");
            }
            return Yup.string().nullable();
        }),
        mac_id: Yup.lazy(() => {
            if (
                availableControls.includes("mac_id") &&
                isRequiredControls.includes("mac_id")
            ) {
                return Yup.string().required("MAC Id is required");
            }
            return Yup.string().nullable();
        }),
        user: Yup.lazy(() => {
            if (
                availableControls.includes("user") &&
                isRequiredControls.includes("user")
            ) {
                return Yup.string().required("User is required");
            }
            return Yup.string().nullable();
        }),
        department: Yup.lazy(() => {
            if (
                availableControls.includes("department") &&
                isRequiredControls.includes("department")
            ) {
                return Yup.string().required("Department is required");
            }
            return Yup.string().nullable();
        }),
        cpu: Yup.lazy(() => {
            if (
                availableControls.includes("cpu") &&
                isRequiredControls.includes("cpu")
            ) {
                return Yup.string().required("CPU is required");
            }
            return Yup.string().nullable();
        }),
        ownership: Yup.lazy(() => {
            if (
                availableControls.includes("ownership") &&
                isRequiredControls.includes("ownership")
            ) {
                return Yup.string().required("Ownership is required");
            }
            return Yup.string().nullable();
        }),
        image_version: Yup.lazy(() => {
            if (
                availableControls.includes("image_version") &&
                isRequiredControls.includes("image_version")
            ) {
                return Yup.string().required("Image Version is required");
            }
            return Yup.string().nullable();
        }),
        ip_address: Yup.lazy(() => {
            if (
                availableControls.includes("ip_address") &&
                isRequiredControls.includes("ip_address")
            ) {
                return Yup.string().required("IP Address is required");
            }
            return Yup.string().nullable();
        }),
        imei_number: Yup.lazy(() => {
            if (
                availableControls.includes("imei_number") &&
                isRequiredControls.includes("imei_number")
            ) {
                return Yup.string().required("IMEI Number is required");
            }
            return Yup.string().nullable();
        }),
        invoice_date: Yup.lazy(() => {
            if (
                availableControls.includes("invoice_date") &&
                isRequiredControls.includes("invoice_date")
            ) {
                return Yup.string().required("Invoice Date is required");
            }
            return Yup.string().nullable();
        }),
        serial_number: Yup.lazy(() => {
            if (
                availableControls.includes("serial_number") &&
                isRequiredControls.includes("serial_number")
            ) {
                return Yup.string().required("Serial Number is required");
            }
            return Yup.string().nullable();
        }),
        host_name: Yup.lazy(() => {
            if (
                availableControls.includes("host_name") &&
                isRequiredControls.includes("host_name")
            ) {
                return Yup.string().required("Host Name is required");
            }
            return Yup.string().nullable();
        }),
        host_description: Yup.lazy(() => {
            if (
                availableControls.includes("host_description") &&
                isRequiredControls.includes("host_description")
            ) {
                return Yup.string().required("Host Description is required");
            }
            return Yup.string().nullable();
        }),
        data_port: Yup.lazy(() => {
            if (
                availableControls.includes("data_port") &&
                isRequiredControls.includes("data_port")
            ) {
                return Yup.string().required("Data Port is required");
            }
            return Yup.string().nullable();
        }),
        free_hdd_slot_1: Yup.lazy(() => {
            if (
                availableControls.includes("free_hdd_slot_1") &&
                isRequiredControls.includes("free_hdd_slot_1")
            ) {
                return Yup.string().required("Free HDD Slot 1 is required");
            }
            return Yup.string().nullable();
        }),
        free_hdd_slot_2: Yup.lazy(() => {
            if (
                availableControls.includes("free_hdd_slot_2") &&
                isRequiredControls.includes("free_hdd_slot_2")
            ) {
                return Yup.string().required("Free HDD Slot 2 is required");
            }
            return Yup.string().nullable();
        }),
        free_hdd_slot_3: Yup.lazy(() => {
            if (
                availableControls.includes("free_hdd_slot_3") &&
                isRequiredControls.includes("free_hdd_slot_3")
            ) {
                return Yup.string().required("Free HDD Slot 3 is required");
            }
            return Yup.string().nullable();
        }),
        free_hdd_slot_4: Yup.lazy(() => {
            if (
                availableControls.includes("free_hdd_slot_4") &&
                isRequiredControls.includes("free_hdd_slot_4")
            ) {
                return Yup.string().required("Free HDD Slot 4 is required");
            }
            return Yup.string().nullable();
        }),
        free_hdd_slot_5: Yup.lazy(() => {
            if (
                availableControls.includes("free_hdd_slot_5") &&
                isRequiredControls.includes("free_hdd_slot_5")
            ) {
                return Yup.string().required("Free HDD Slot 5 is required");
            }
            return Yup.string().nullable();
        }),
        free_hdd_slot_6: Yup.lazy(() => {
            if (
                availableControls.includes("free_hdd_slot_6") &&
                isRequiredControls.includes("free_hdd_slot_6")
            ) {
                return Yup.string().required("Free HDD Slot 6 is required");
            }
            return Yup.string().nullable();
        }),
        free_hdd_slot_7: Yup.lazy(() => {
            if (
                availableControls.includes("free_hdd_slot_7") &&
                isRequiredControls.includes("free_hdd_slot_7")
            ) {
                return Yup.string().required("Free HDD Slot 7 is required");
            }
            return Yup.string().nullable();
        }),
        free_hdd_slot_8: Yup.lazy(() => {
            if (
                availableControls.includes("free_hdd_slot_8") &&
                isRequiredControls.includes("free_hdd_slot_8")
            ) {
                return Yup.string().required("Free HDD Slot 8 is required");
            }
            return Yup.string().nullable();
        }),
        free_hdd_slot_9: Yup.lazy(() => {
            if (
                availableControls.includes("free_hdd_slot_9") &&
                isRequiredControls.includes("free_hdd_slot_9")
            ) {
                return Yup.string().required("Free HDD Slot 9 is required");
            }
            return Yup.string().nullable();
        }),
        free_hdd_slot_10: Yup.lazy(() => {
            if (
                availableControls.includes("free_hdd_slot_10") &&
                isRequiredControls.includes("free_hdd_slot_10")
            ) {
                return Yup.string().required("Free HDD Slot 10 is required");
            }
            return Yup.string().nullable();
        }),
        raid_info: Yup.lazy(() => {
            if (
                availableControls.includes("raid_info") &&
                isRequiredControls.includes("raid_info")
            ) {
                return Yup.string().required("Raid Info is required");
            }
            return Yup.string().nullable();
        }),
        available_space_details: Yup.lazy(() => {
            if (
                availableControls.includes("available_space_details") &&
                isRequiredControls.includes("available_space_details")
            ) {
                return Yup.string().required("Available Space Details is required");
            }
            return Yup.string().nullable();
        }),
        usable_space_details: Yup.lazy(() => {
            if (
                availableControls.includes("usable_space_details") &&
                isRequiredControls.includes("usable_space_details")
            ) {
                return Yup.string().required("Unable Space Details is required");
            }
            return Yup.string().nullable();
        }),
        os_details: Yup.lazy(() => {
            if (
                availableControls.includes("os_details") &&
                isRequiredControls.includes("os_details")
            ) {
                return Yup.string().required("OS Details is required");
            }
            return Yup.string().nullable();
        }),
        po_number: Yup.lazy(() => {
            if (
                availableControls.includes("po_number") &&
                isRequiredControls.includes("po_number")
            ) {
                return Yup.string().required("PO Number is required");
            }
            return Yup.string().nullable();
        }),
        invoice_number: Yup.lazy(() => {
            if (
                availableControls.includes("invoice_number") &&
                isRequiredControls.includes("invoice_number")
            ) {
                return Yup.string().required("Invoice Number is required");
            }
            return Yup.string().nullable();
        }),
        far_number: Yup.lazy(() => {
            if (
                availableControls.includes("far_number") &&
                isRequiredControls.includes("far_number")
            ) {
                return Yup.string().required("Far Number is required");
            }
            return Yup.string().nullable();
        }),
        warranty_remaining_days: Yup.lazy(() => {
            if (
                availableControls.includes("warranty_remaining_days") &&
                isRequiredControls.includes("warranty_remaining_days")
            ) {
                return Yup.string().required("Warranty Remaining Days is required");
            }
            return Yup.string().nullable();
        }),
        warranty_start_date: Yup.lazy(() => {
            if (
                availableControls.includes("warranty_start_date") &&
                isRequiredControls.includes("warranty_start_date")
            ) {
                return Yup.string().required("Warranty Start Date is required");
            }
            return Yup.string().nullable();
        }),
        warranty_end_date: Yup.lazy(() => {
            if (
                availableControls.includes("warranty_end_date") &&
                isRequiredControls.includes("warranty_end_date")
            ) {
                return Yup.string().required("Warranty End Date is required");
            }
            return Yup.string().nullable();
        }),
        amc: Yup.lazy(() => {
            if (
                availableControls.includes("amc") &&
                isRequiredControls.includes("amc")
            ) {
                return Yup.string().required("AMC is required");
            }
            return Yup.string().nullable();
        }),
        amc_start_date: Yup.lazy(() => {
            if (
                availableControls.includes("amc_start_date") &&
                isRequiredControls.includes("amc_start_date")
            ) {
                return Yup.string().required("AMC Start Date is required");
            }
            return Yup.string().nullable();
        }),
        amc_end_date: Yup.lazy(() => {
            if (
                availableControls.includes("amc_end_date") &&
                isRequiredControls.includes("amc_end_date")
            ) {
                return Yup.string().required("AMC End Date is required");
            }
            return Yup.string().nullable();
        }),
        amc_given_to: Yup.lazy(() => {
            if (
                availableControls.includes("amc_given_to") &&
                isRequiredControls.includes("amc_given_to")
            ) {
                return Yup.string().required("AMC Given to is required");
            }
            return Yup.string().nullable();
        }),
        extension: Yup.lazy(() => {
            if (
                availableControls.includes("extension") &&
                isRequiredControls.includes("extension")
            ) {
                return Yup.string().required("Extension is required");
            }
            return Yup.string().nullable();
        }),
        display_name: Yup.lazy(() => {
            if (
                availableControls.includes("display_name") &&
                isRequiredControls.includes("display_name")
            ) {
                return Yup.string().required("Display Name is required");
            }
            return Yup.string().nullable();
        }),
        rack_number: Yup.lazy(() => {
            if (
                availableControls.includes("rack_number") &&
                isRequiredControls.includes("rack_number")
            ) {
                return Yup.string().required("Rack Number is required");
            }
            return Yup.string().nullable();
        }),
        fiber_module: Yup.lazy(() => {
            if (
                availableControls.includes("fiber_module") &&
                isRequiredControls.includes("fiber_module")
            ) {
                return Yup.string().required("Fiber Module is required");
            }
            return Yup.string().nullable();
        }),
        graphic_card: Yup.lazy(() => {
            if (
                availableControls.includes("graphic_card") &&
                isRequiredControls.includes("graphic_card")
            ) {
                return Yup.string().required("Graphic Card is required");
            }
            return Yup.string().nullable();
        }),
        remarks: Yup.lazy(() => {
            if (
                availableControls.includes("remarks") &&
                isRequiredControls.includes("remarks")
            ) {
                return Yup.string().required("Remarks is required");
            }
            return Yup.string().nullable();
        }),
        configuration_description: Yup.lazy(() => {
            if (
                availableControls.includes("configuration_description") &&
                isRequiredControls.includes("configuration_description")
            ) {
                return Yup.string().required("Configuration Description is required");
            }
            return Yup.string().nullable();
        }),
        employee_email: (isWFH) && Yup.lazy(() => {
            if (
                availableControls.includes("employee_email") &&
                isRequiredControls.includes("employee_email")
            ) {
                return Yup.string().required("Employee Email is required");
            }
            return Yup.string().nullable();
        }),
        component_name: Yup.lazy(() => {
            if (
                availableControls.includes("component") &&
                isRequiredControls.includes("component")
            ) {
                return Yup.string().required("Asset Component is required");
            }
            return Yup.string().nullable();
        }),
    });
};