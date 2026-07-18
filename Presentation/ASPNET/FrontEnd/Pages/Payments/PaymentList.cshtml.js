const App = {
    setup() {
        const state = Vue.reactive({
            mainData: [],
            invoices: [],
            accounts: [],
            deleteMode: false,
            mainTitle: null,
            id: '',
            paymentNumber: '',
            paymentDate: null,
            invoiceId: null,
            accountId: null,
            amount: 0,
            paymentMethod: 1,
            reference: '',
            description: '',
            errors: {
                paymentDate: '',
                accountId: '',
                amount: ''
            },
            isSubmitting: false,
        });

        const paymentMethods = [
            { id: 1, name: 'نقداً (Cash)' },
            { id: 2, name: 'تحويل بنكي (Bank Transfer)' },
            { id: 3, name: 'شيك (Check)' },
            { id: 4, name: 'بطاقة ائتمان (Credit Card)' }
        ];

        const mainGridRef = Vue.ref(null);
        const mainModalRef = Vue.ref(null);
        const paymentNumberRef = Vue.ref(null);
        const paymentDateRef = Vue.ref(null);
        const invoiceIdRef = Vue.ref(null);
        const accountIdRef = Vue.ref(null);
        const amountRef = Vue.ref(null);
        const paymentMethodRef = Vue.ref(null);
        const referenceRef = Vue.ref(null);

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/Payment/GetPaymentList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getInvoices: async () => {
                try {
                    const response = await AxiosManager.get('/Invoice/GetInvoiceList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            getAccounts: async () => {
                try {
                    const response = await AxiosManager.get('/Account/GetAccountList', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            createMainData: async (paymentDate, invoiceId, accountId, amount, paymentMethod, reference, description, createdById) => {
                try {
                    const response = await AxiosManager.post('/Payment/CreatePayment', {
                        paymentDate, invoiceId, accountId, amount, paymentMethod, reference, description, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (id, paymentDate, invoiceId, accountId, amount, paymentMethod, reference, description, updatedById) => {
                try {
                    const response = await AxiosManager.post('/Payment/UpdatePayment', {
                        id, paymentDate, invoiceId, accountId, amount, paymentMethod, reference, description, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/Payment/DeletePayment', {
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
                    paymentDate: new Date(item.paymentDate),
                    createdAtUtc: new Date(item.createdAtUtc),
                    paymentMethodName: paymentMethods.find(x => x.id === item.paymentMethod)?.name || ''
                }));
                state.mainData = formattedData;
            },
            populateInvoices: async () => {
                const response = await services.getInvoices();
                state.invoices = response?.data?.content?.data || [];
            },
            populateAccounts: async () => {
                const response = await services.getAccounts();
                state.accounts = response?.data?.content?.data || [];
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
                        { field: 'paymentNumber', headerText: 'رقم الدفعة', width: 150 },
                        { field: 'paymentDate', headerText: 'التاريخ', width: 150, format: 'yyyy-MM-dd' },
                        { field: 'account.name', headerText: 'الحساب', width: 200 },
                        { field: 'amount', headerText: 'المبلغ', width: 150, format: 'N2' },
                        { field: 'paymentMethodName', headerText: 'طريقة الدفع', width: 150 },
                        { field: 'reference', headerText: 'المرجع', width: 150 },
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
                        mainGrid.obj.autoFitColumns(['paymentNumber', 'paymentDate', 'account.name', 'amount', 'paymentMethodName']);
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
                            state.mainTitle = 'إضافة دفعة';
                            state.id = '';
                            state.paymentNumber = '';
                            state.paymentDate = new Date();
                            state.invoiceId = null;
                            state.accountId = null;
                            state.amount = 0;
                            state.paymentMethod = 1;
                            state.reference = '';
                            state.description = '';
                            
                            paymentDateText.refresh();
                            invoiceDrop.refresh();
                            accountDrop.refresh();
                            amountText.refresh();
                            paymentMethodDrop.refresh();
                            mainModal.obj.show();
                        }

                        if (args.item.id === 'EditCustom') {
                            state.deleteMode = false;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = 'تعديل دفعة';
                                state.id = selectedRecord.id ?? '';
                                state.paymentNumber = selectedRecord.paymentNumber ?? '';
                                state.paymentDate = selectedRecord.paymentDate ? new Date(selectedRecord.paymentDate) : new Date();
                                state.invoiceId = selectedRecord.invoiceId ?? null;
                                state.accountId = selectedRecord.accountId ?? null;
                                state.amount = selectedRecord.amount ?? 0;
                                state.paymentMethod = selectedRecord.paymentMethod ?? 1;
                                state.reference = selectedRecord.reference ?? '';
                                state.description = selectedRecord.description ?? '';
                                
                                paymentDateText.refresh();
                                invoiceDrop.refresh();
                                accountDrop.refresh();
                                amountText.refresh();
                                paymentMethodDrop.refresh();
                                mainModal.obj.show();
                            }
                        }

                        if (args.item.id === 'DeleteCustom') {
                            state.deleteMode = true;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = 'حذف الدفعة؟';
                                state.id = selectedRecord.id ?? '';
                                state.paymentNumber = selectedRecord.paymentNumber ?? '';
                                state.paymentDate = selectedRecord.paymentDate ? new Date(selectedRecord.paymentDate) : new Date();
                                state.invoiceId = selectedRecord.invoiceId ?? null;
                                state.accountId = selectedRecord.accountId ?? null;
                                state.amount = selectedRecord.amount ?? 0;
                                state.paymentMethod = selectedRecord.paymentMethod ?? 1;
                                state.reference = selectedRecord.reference ?? '';
                                state.description = selectedRecord.description ?? '';
                                
                                paymentDateText.refresh();
                                invoiceDrop.refresh();
                                accountDrop.refresh();
                                amountText.refresh();
                                paymentMethodDrop.refresh();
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

        const paymentNumberText = {
            obj: null,
            create: () => {
                paymentNumberText.obj = new ej.inputs.TextBox({
                    placeholder: '[تلقائي]',
                    readonly: true
                });
                paymentNumberText.obj.appendTo(paymentNumberRef.value);
            }
        };

        const paymentDateText = {
            obj: null,
            create: () => {
                paymentDateText.obj = new ej.calendars.DatePicker({
                    placeholder: 'اختر التاريخ',
                    format: 'yyyy-MM-dd',
                    change: (e) => {
                        state.paymentDate = e.value;
                    }
                });
                paymentDateText.obj.appendTo(paymentDateRef.value);
            },
            refresh: () => {
                if (paymentDateText.obj) {
                    paymentDateText.obj.value = state.paymentDate;
                }
            }
        };

        const invoiceDrop = {
            obj: null,
            create: () => {
                invoiceDrop.obj = new ej.dropdowns.DropDownList({
                    dataSource: state.invoices,
                    fields: { text: 'invoiceNumber', value: 'id' },
                    placeholder: 'اختر الفاتورة (إن وجدت)',
                    allowFiltering: true,
                    filterBarPlaceholder: 'بحث',
                    change: (e) => {
                        state.invoiceId = e.value;
                    }
                });
                invoiceDrop.obj.appendTo(invoiceIdRef.value);
            },
            refresh: () => {
                if (invoiceDrop.obj) {
                    invoiceDrop.obj.dataSource = state.invoices;
                    invoiceDrop.obj.value = state.invoiceId;
                }
            }
        };

        const accountDrop = {
            obj: null,
            create: () => {
                accountDrop.obj = new ej.dropdowns.DropDownList({
                    dataSource: state.accounts,
                    fields: { text: 'name', value: 'id' },
                    placeholder: 'اختر الحساب',
                    allowFiltering: true,
                    filterBarPlaceholder: 'بحث',
                    change: (e) => {
                        state.accountId = e.value;
                    }
                });
                accountDrop.obj.appendTo(accountIdRef.value);
            },
            refresh: () => {
                if (accountDrop.obj) {
                    accountDrop.obj.dataSource = state.accounts;
                    accountDrop.obj.value = state.accountId;
                }
            }
        };

        const paymentMethodDrop = {
            obj: null,
            create: () => {
                paymentMethodDrop.obj = new ej.dropdowns.DropDownList({
                    dataSource: paymentMethods,
                    fields: { text: 'name', value: 'id' },
                    placeholder: 'طريقة الدفع',
                    change: (e) => {
                        state.paymentMethod = e.value;
                    }
                });
                paymentMethodDrop.obj.appendTo(paymentMethodRef.value);
            },
            refresh: () => {
                if (paymentMethodDrop.obj) {
                    paymentMethodDrop.obj.value = state.paymentMethod;
                }
            }
        };

        const amountText = {
            obj: null,
            create: () => {
                amountText.obj = new ej.inputs.NumericTextBox({
                    placeholder: 'أدخل المبلغ',
                    format: 'n2',
                    min: 0,
                    change: (e) => {
                        state.amount = e.value;
                    }
                });
                amountText.obj.appendTo(amountRef.value);
            },
            refresh: () => {
                if (amountText.obj) {
                    amountText.obj.value = parseFloat(state.amount);
                }
            }
        };

        const validateForm = function () {
            state.errors.paymentDate = '';
            state.errors.accountId = '';
            state.errors.amount = '';

            let isValid = true;

            if (!state.paymentDate) {
                state.errors.paymentDate = 'تاريخ الدفعة مطلوب.';
                isValid = false;
            }
            if (!state.accountId) {
                state.errors.accountId = 'الحساب مطلوب.';
                isValid = false;
            }
            if (!state.amount || state.amount <= 0) {
                state.errors.amount = 'المبلغ يجب أن يكون أكبر من صفر.';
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
                        ? await services.createMainData(state.paymentDate, state.invoiceId, state.accountId, state.amount, state.paymentMethod, state.reference, state.description, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.paymentDate, state.invoiceId, state.accountId, state.amount, state.paymentMethod, state.reference, state.description, StorageManager.getUserId());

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
            () => state.paymentDate,
            (newVal, oldVal) => {
                state.errors.paymentDate = '';
            }
        );

        Vue.watch(
            () => state.accountId,
            (newVal, oldVal) => {
                state.errors.accountId = '';
            }
        );

        Vue.watch(
            () => state.amount,
            (newVal, oldVal) => {
                state.errors.amount = '';
            }
        );

        Vue.onMounted(async () => {
            try {
                await SecurityManager.authorizePage(['Payments']);
                await SecurityManager.validateToken();
                await methods.populateInvoices();
                await methods.populateAccounts();
                await methods.populateMainData();
                await mainGrid.create(state.mainData);
                paymentNumberText.create();
                paymentDateText.create();
                invoiceDrop.create();
                accountDrop.create();
                paymentMethodDrop.create();
                amountText.create();
                mainModal.create();
            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        return {
            mainGridRef,
            mainModalRef,
            paymentNumberRef,
            paymentDateRef,
            invoiceIdRef,
            accountIdRef,
            amountRef,
            paymentMethodRef,
            referenceRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');
