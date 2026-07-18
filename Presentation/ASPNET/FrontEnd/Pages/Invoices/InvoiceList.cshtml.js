const App = {
    setup() {
        const state = Vue.reactive({
            mainData: [],
            customers: [],
            vendors: [],
            deleteMode: false,
            mainTitle: null,
            id: '',
            invoiceNumber: '',
            invoiceType: 1,
            referenceId: '',
            invoiceDate: null,
            dueDate: null,
            customerId: null,
            vendorId: null,
            totalAmount: 0,
            amountPaid: 0,
            description: '',
            status: 1,
            errors: {
                invoiceType: '',
                invoiceDate: '',
                dueDate: '',
                totalAmount: ''
            },
            isSubmitting: false,
        });

        const invoiceTypes = [
            { id: 1, name: 'مبيعات (Sales)' },
            { id: 2, name: 'مشتريات (Purchase)' }
        ];

        const invoiceStatuses = [
            { id: 1, name: 'مسودة (Draft)' },
            { id: 2, name: 'معتمدة (Approved)' },
            { id: 3, name: 'مدفوعة جزئياً (Partially Paid)' },
            { id: 4, name: 'مدفوعة بالكامل (Paid)' },
            { id: 5, name: 'ملغاة (Canceled)' }
        ];

        const mainGridRef = Vue.ref(null);
        const mainModalRef = Vue.ref(null);
        const invoiceNumberRef = Vue.ref(null);
        const invoiceTypeRef = Vue.ref(null);
        const referenceIdRef = Vue.ref(null);
        const invoiceDateRef = Vue.ref(null);
        const dueDateRef = Vue.ref(null);
        const customerIdRef = Vue.ref(null);
        const vendorIdRef = Vue.ref(null);
        const totalAmountRef = Vue.ref(null);
        const amountPaidRef = Vue.ref(null);
        const statusRef = Vue.ref(null);

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/Invoice/GetInvoiceList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getCustomers: async () => {
                try {
                    const response = await AxiosManager.get('/Customer/GetCustomerList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getVendors: async () => {
                try {
                    const response = await AxiosManager.get('/Vendor/GetVendorList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createMainData: async (invoiceType, referenceId, invoiceDate, dueDate, customerId, vendorId, totalAmount, amountPaid, description, status, createdById) => {
                try {
                    const response = await AxiosManager.post('/Invoice/CreateInvoice', {
                        invoiceType, referenceId, invoiceDate, dueDate, customerId, vendorId, totalAmount, amountPaid, description, status, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (id, invoiceType, referenceId, invoiceDate, dueDate, customerId, vendorId, totalAmount, amountPaid, description, status, updatedById) => {
                try {
                    const response = await AxiosManager.post('/Invoice/UpdateInvoice', {
                        id, invoiceType, referenceId, invoiceDate, dueDate, customerId, vendorId, totalAmount, amountPaid, description, status, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/Invoice/DeleteInvoice', {
                        id, deletedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
        };

        const methods = {
            populateMainData: async () => {
                const response = await services.getMainData();
                const formattedData = response?.data?.content?.data.map(item => ({
                    ...item,
                    invoiceDate: new Date(item.invoiceDate),
                    dueDate: new Date(item.dueDate),
                    createdAtUtc: new Date(item.createdAtUtc),
                    invoiceTypeName: invoiceTypes.find(x => x.id === item.invoiceType)?.name || '',
                    statusName: invoiceStatuses.find(x => x.id === item.status)?.name || ''
                }));
                state.mainData = formattedData;
            },
            populateCustomers: async () => {
                const response = await services.getCustomers();
                state.customers = response?.data?.content?.data || [];
            },
            populateVendors: async () => {
                const response = await services.getVendors();
                state.vendors = response?.data?.content?.data || [];
            }
        };

        const mainGrid = {
            obj: null,
            create: async (dataSource) => {
                mainGrid.obj = new ej.grids.Grid({
                    height: '240px',
                    dataSource: dataSource,
                    allowFiltering: true,
                    allowSorting: true,
                    allowSelection: true,
                    allowGrouping: true,
                    allowTextWrap: true,
                    allowResizing: true,
                    allowPaging: true,
                    allowExcelExport: true,
                    filterSettings: { type: 'CheckBox' },
                    sortSettings: { columns: [{ field: 'createdAtUtc', direction: 'Descending' }] },
                    pageSettings: { currentPage: 1, pageSize: 50, pageSizes: ["10", "20", "50", "100", "200", "All"] },
                    selectionSettings: { persistSelection: true, type: 'Single' },
                    autoFit: true,
                    showColumnMenu: true,
                    gridLines: 'Horizontal',
                    columns: [
                        { type: 'checkbox', width: 60 },
                        {
                            field: 'id', isPrimaryKey: true, headerText: 'Id', visible: false
                        },
                        { field: 'invoiceNumber', headerText: 'رقم الفاتورة', width: 150 },
                        { field: 'invoiceTypeName', headerText: 'النوع', width: 150 },
                        { field: 'invoiceDate', headerText: 'التاريخ', width: 120, format: 'yyyy-MM-dd' },
                        { field: 'dueDate', headerText: 'تاريخ الاستحقاق', width: 150, format: 'yyyy-MM-dd' },
                        { field: 'totalAmount', headerText: 'المبلغ الإجمالي', width: 150, format: 'N2' },
                        { field: 'statusName', headerText: 'الحالة', width: 150 },
                        { field: 'createdAtUtc', headerText: 'تاريخ الإنشاء', width: 150, format: 'yyyy-MM-dd HH:mm' }
                    ],
                    toolbar: [
                        'ExcelExport', 'Search',
                        { type: 'Separator' },
                        { text: 'إضافة', tooltipText: 'إضافة', prefixIcon: 'e-add', id: 'AddCustom' },
                        { text: 'تعديل', tooltipText: 'تعديل', prefixIcon: 'e-edit', id: 'EditCustom' },
                        { text: 'حذف', tooltipText: 'حذف', prefixIcon: 'e-delete', id: 'DeleteCustom' },
                        { type: 'Separator' },
                    ],
                    beforeDataBound: () => { },
                    dataBound: function () {
                        mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], false);
                        mainGrid.obj.autoFitColumns(['invoiceNumber', 'invoiceTypeName', 'invoiceDate', 'totalAmount', 'statusName']);
                    },
                    excelExportComplete: () => { },
                    rowSelected: () => {
                        if (mainGrid.obj.getSelectedRecords().length === 1) {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], true);
                        } else {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], false);
                        }
                    },
                    rowDeselected: () => {
                        if (mainGrid.obj.getSelectedRecords().length === 1) {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], true);
                        } else {
                            mainGrid.obj.toolbarModule.enableItems(['EditCustom', 'DeleteCustom'], false);
                        }
                    },
                    rowSelecting: () => {
                        if (mainGrid.obj.getSelectedRecords().length) {
                            mainGrid.obj.clearSelection();
                        }
                    },
                    toolbarClick: (args) => {
                        if (args.item.id === 'MainGrid_excelexport') {
                            mainGrid.obj.excelExport();
                        }

                        if (args.item.id === 'AddCustom') {
                            state.deleteMode = false;
                            state.mainTitle = 'إضافة فاتورة';
                            state.id = '';
                            state.invoiceNumber = '';
                            state.invoiceType = 1;
                            state.referenceId = '';
                            state.invoiceDate = new Date();
                            state.dueDate = new Date();
                            state.customerId = null;
                            state.vendorId = null;
                            state.totalAmount = 0;
                            state.amountPaid = 0;
                            state.description = '';
                            state.status = 1;
                            
                            invoiceTypeDrop.refresh();
                            invoiceDateText.refresh();
                            dueDateText.refresh();
                            customerDrop.refresh();
                            vendorDrop.refresh();
                            totalAmountText.refresh();
                            amountPaidText.refresh();
                            statusDrop.refresh();
                            mainModal.obj.show();
                        }

                        if (args.item.id === 'EditCustom') {
                            state.deleteMode = false;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = 'تعديل فاتورة';
                                state.id = selectedRecord.id ?? '';
                                state.invoiceNumber = selectedRecord.invoiceNumber ?? '';
                                state.invoiceType = selectedRecord.invoiceType ?? 1;
                                state.referenceId = selectedRecord.referenceId ?? '';
                                state.invoiceDate = selectedRecord.invoiceDate ? new Date(selectedRecord.invoiceDate) : new Date();
                                state.dueDate = selectedRecord.dueDate ? new Date(selectedRecord.dueDate) : new Date();
                                state.customerId = selectedRecord.customerId ?? null;
                                state.vendorId = selectedRecord.vendorId ?? null;
                                state.totalAmount = selectedRecord.totalAmount ?? 0;
                                state.amountPaid = selectedRecord.amountPaid ?? 0;
                                state.description = selectedRecord.description ?? '';
                                state.status = selectedRecord.status ?? 1;
                                
                                invoiceTypeDrop.refresh();
                                invoiceDateText.refresh();
                                dueDateText.refresh();
                                customerDrop.refresh();
                                vendorDrop.refresh();
                                totalAmountText.refresh();
                                amountPaidText.refresh();
                                statusDrop.refresh();
                                mainModal.obj.show();
                            }
                        }

                        if (args.item.id === 'DeleteCustom') {
                            state.deleteMode = true;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = 'حذف الفاتورة؟';
                                state.id = selectedRecord.id ?? '';
                                state.invoiceNumber = selectedRecord.invoiceNumber ?? '';
                                state.invoiceType = selectedRecord.invoiceType ?? 1;
                                state.referenceId = selectedRecord.referenceId ?? '';
                                state.invoiceDate = selectedRecord.invoiceDate ? new Date(selectedRecord.invoiceDate) : new Date();
                                state.dueDate = selectedRecord.dueDate ? new Date(selectedRecord.dueDate) : new Date();
                                state.customerId = selectedRecord.customerId ?? null;
                                state.vendorId = selectedRecord.vendorId ?? null;
                                state.totalAmount = selectedRecord.totalAmount ?? 0;
                                state.amountPaid = selectedRecord.amountPaid ?? 0;
                                state.description = selectedRecord.description ?? '';
                                state.status = selectedRecord.status ?? 1;
                                
                                invoiceTypeDrop.refresh();
                                invoiceDateText.refresh();
                                dueDateText.refresh();
                                customerDrop.refresh();
                                vendorDrop.refresh();
                                totalAmountText.refresh();
                                amountPaidText.refresh();
                                statusDrop.refresh();
                                mainModal.obj.show();
                            }
                        }
                    }
                });

                mainGrid.obj.appendTo(mainGridRef.value);
            },
            refresh: () => {
                mainGrid.obj.setProperties({ dataSource: state.mainData });
            }
        };

        const mainModal = {
            obj: null,
            create: () => {
                mainModal.obj = new bootstrap.Modal(mainModalRef.value, {
                    backdrop: 'static',
                    keyboard: false
                });
            }
        };

        const invoiceNumberText = {
            obj: null,
            create: () => {
                invoiceNumberText.obj = new ej.inputs.TextBox({
                    placeholder: '[تلقائي]',
                    readonly: true
                });
                invoiceNumberText.obj.appendTo(invoiceNumberRef.value);
            }
        };

        const invoiceTypeDrop = {
            obj: null,
            create: () => {
                invoiceTypeDrop.obj = new ej.dropdowns.DropDownList({
                    dataSource: invoiceTypes,
                    fields: { text: 'name', value: 'id' },
                    placeholder: 'اختر نوع الفاتورة',
                    change: (e) => {
                        state.invoiceType = e.value;
                    }
                });
                invoiceTypeDrop.obj.appendTo(invoiceTypeRef.value);
            },
            refresh: () => {
                if (invoiceTypeDrop.obj) {
                    invoiceTypeDrop.obj.value = state.invoiceType;
                }
            }
        };

        const statusDrop = {
            obj: null,
            create: () => {
                statusDrop.obj = new ej.dropdowns.DropDownList({
                    dataSource: invoiceStatuses,
                    fields: { text: 'name', value: 'id' },
                    placeholder: 'الحالة',
                    change: (e) => {
                        state.status = e.value;
                    }
                });
                statusDrop.obj.appendTo(statusRef.value);
            },
            refresh: () => {
                if (statusDrop.obj) {
                    statusDrop.obj.value = state.status;
                }
            }
        };

        const invoiceDateText = {
            obj: null,
            create: () => {
                invoiceDateText.obj = new ej.calendars.DatePicker({
                    placeholder: 'اختر التاريخ',
                    format: 'yyyy-MM-dd',
                    change: (e) => {
                        state.invoiceDate = e.value;
                    }
                });
                invoiceDateText.obj.appendTo(invoiceDateRef.value);
            },
            refresh: () => {
                if (invoiceDateText.obj) {
                    invoiceDateText.obj.value = state.invoiceDate;
                }
            }
        };

        const dueDateText = {
            obj: null,
            create: () => {
                dueDateText.obj = new ej.calendars.DatePicker({
                    placeholder: 'اختر تاريخ الاستحقاق',
                    format: 'yyyy-MM-dd',
                    change: (e) => {
                        state.dueDate = e.value;
                    }
                });
                dueDateText.obj.appendTo(dueDateRef.value);
            },
            refresh: () => {
                if (dueDateText.obj) {
                    dueDateText.obj.value = state.dueDate;
                }
            }
        };

        const customerDrop = {
            obj: null,
            create: () => {
                customerDrop.obj = new ej.dropdowns.DropDownList({
                    dataSource: state.customers,
                    fields: { text: 'name', value: 'id' },
                    placeholder: 'اختر العميل (إن وجد)',
                    allowFiltering: true,
                    filterBarPlaceholder: 'بحث',
                    change: (e) => {
                        state.customerId = e.value;
                    }
                });
                customerDrop.obj.appendTo(customerIdRef.value);
            },
            refresh: () => {
                if (customerDrop.obj) {
                    customerDrop.obj.dataSource = state.customers;
                    customerDrop.obj.value = state.customerId;
                }
            }
        };

        const vendorDrop = {
            obj: null,
            create: () => {
                vendorDrop.obj = new ej.dropdowns.DropDownList({
                    dataSource: state.vendors,
                    fields: { text: 'name', value: 'id' },
                    placeholder: 'اختر المورد (إن وجد)',
                    allowFiltering: true,
                    filterBarPlaceholder: 'بحث',
                    change: (e) => {
                        state.vendorId = e.value;
                    }
                });
                vendorDrop.obj.appendTo(vendorIdRef.value);
            },
            refresh: () => {
                if (vendorDrop.obj) {
                    vendorDrop.obj.dataSource = state.vendors;
                    vendorDrop.obj.value = state.vendorId;
                }
            }
        };

        const totalAmountText = {
            obj: null,
            create: () => {
                totalAmountText.obj = new ej.inputs.NumericTextBox({
                    placeholder: 'أدخل الإجمالي',
                    format: 'n2',
                    min: 0,
                    change: (e) => {
                        state.totalAmount = e.value;
                    }
                });
                totalAmountText.obj.appendTo(totalAmountRef.value);
            },
            refresh: () => {
                if (totalAmountText.obj) {
                    totalAmountText.obj.value = parseFloat(state.totalAmount);
                }
            }
        };

        const amountPaidText = {
            obj: null,
            create: () => {
                amountPaidText.obj = new ej.inputs.NumericTextBox({
                    placeholder: 'أدخل المدفوع',
                    format: 'n2',
                    min: 0,
                    change: (e) => {
                        state.amountPaid = e.value;
                    }
                });
                amountPaidText.obj.appendTo(amountPaidRef.value);
            },
            refresh: () => {
                if (amountPaidText.obj) {
                    amountPaidText.obj.value = parseFloat(state.amountPaid);
                }
            }
        };

        const validateForm = function () {
            state.errors.invoiceType = '';
            state.errors.invoiceDate = '';
            state.errors.dueDate = '';
            state.errors.totalAmount = '';

            let isValid = true;

            if (!state.invoiceDate) {
                state.errors.invoiceDate = 'تاريخ الفاتورة مطلوب.';
                isValid = false;
            }
            if (!state.dueDate) {
                state.errors.dueDate = 'تاريخ الاستحقاق مطلوب.';
                isValid = false;
            }
            if (!state.totalAmount || state.totalAmount <= 0) {
                state.errors.totalAmount = 'المبلغ الإجمالي يجب أن يكون أكبر من صفر.';
                isValid = false;
            }

            return isValid;
        };

        const handler = {
            handleSubmit: async function () {
                try {
                    state.isSubmitting = true;
                    await new Promise(resolve => setTimeout(resolve, 300));

                    if (!validateForm()) {
                        return;
                    }

                    const response = state.id === ''
                        ? await services.createMainData(state.invoiceType, state.referenceId, state.invoiceDate, state.dueDate, state.customerId, state.vendorId, state.totalAmount, state.amountPaid, state.description, state.status, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.invoiceType, state.referenceId, state.invoiceDate, state.dueDate, state.customerId, state.vendorId, state.totalAmount, state.amountPaid, state.description, state.status, StorageManager.getUserId());

                    if (response.data.code === 200) {
                        await methods.populateMainData();
                        mainGrid.refresh();
                        Swal.fire({
                            icon: 'success',
                            title: state.deleteMode ? 'Delete Successful' : 'Save Successful',
                            text: 'سيتم إغلاق النموذج...',
                            timer: 2000,
                            showConfirmButton: false
                        });
                        setTimeout(() => {
                            mainModal.obj.hide();
                        }, 2000);
                    } else {
                        Swal.fire({
                            icon: 'error',
                            title: state.deleteMode ? 'Delete Failed' : 'Save Failed',
                            text: response.data.message ?? 'Please check your data.',
                            confirmButtonText: 'Try Again'
                        });
                    }

                } catch (error) {
                    Swal.fire({
                        icon: 'error',
                        title: 'An Error Occurred',
                        text: error.response?.data?.message ?? 'Please try again.',
                        confirmButtonText: 'OK'
                    });
                } finally {
                    state.isSubmitting = false;
                }
            },
        };

        Vue.watch(
            () => state.invoiceDate,
            (newVal, oldVal) => {
                state.errors.invoiceDate = '';
            }
        );

        Vue.watch(
            () => state.totalAmount,
            (newVal, oldVal) => {
                state.errors.totalAmount = '';
            }
        );

        Vue.onMounted(async () => {
            try {
                await SecurityManager.authorizePage(['Invoices']);
                await SecurityManager.validateToken();
                await methods.populateCustomers();
                await methods.populateVendors();
                await methods.populateMainData();
                await mainGrid.create(state.mainData);
                invoiceNumberText.create();
                invoiceTypeDrop.create();
                invoiceDateText.create();
                dueDateText.create();
                customerDrop.create();
                vendorDrop.create();
                totalAmountText.create();
                amountPaidText.create();
                statusDrop.create();
                mainModal.create();
            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        return {
            mainGridRef,
            mainModalRef,
            invoiceNumberRef,
            invoiceTypeRef,
            referenceIdRef,
            invoiceDateRef,
            dueDateRef,
            customerIdRef,
            vendorIdRef,
            totalAmountRef,
            amountPaidRef,
            statusRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');
