const App = {
    setup() {
        const state = Vue.reactive({
            mainData: [],
            accounts: [],
            deleteMode: false,
            mainTitle: null,
            id: '',
            expenseNumber: '',
            expenseDate: null,
            accountId: null,
            amount: 0,
            reference: '',
            description: '',
            errors: {
                expenseDate: '',
                accountId: '',
                amount: ''
            },
            isSubmitting: false,
        });

        const mainGridRef = Vue.ref(null);
        const mainModalRef = Vue.ref(null);
        const expenseNumberRef = Vue.ref(null);
        const expenseDateRef = Vue.ref(null);
        const accountIdRef = Vue.ref(null);
        const amountRef = Vue.ref(null);
        const referenceRef = Vue.ref(null);

        const services = {
            getMainData: async () => {
                try {
                    const response = await AxiosManager.get('/Expense/GetExpenseList', {});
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
            createMainData: async (expenseDate, accountId, amount, reference, description, createdById) => {
                try {
                    const response = await AxiosManager.post('/Expense/CreateExpense', {
                        expenseDate, accountId, amount, reference, description, createdById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            updateMainData: async (id, expenseDate, accountId, amount, reference, description, updatedById) => {
                try {
                    const response = await AxiosManager.post('/Expense/UpdateExpense', {
                        id, expenseDate, accountId, amount, reference, description, updatedById
                    });
                    return response;
                } catch (error) {
                    throw error;
                }
            },
            deleteMainData: async (id, deletedById) => {
                try {
                    const response = await AxiosManager.post('/Expense/DeleteExpense', {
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
                    expenseDate: new Date(item.expenseDate),
                    createdAtUtc: new Date(item.createdAtUtc)
                }));
                state.mainData = formattedData;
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
                        { field: 'expenseNumber', headerText: 'رقم المصروف', width: 150 },
                        { field: 'expenseDate', headerText: 'التاريخ', width: 150, format: 'yyyy-MM-dd' },
                        { field: 'account.name', headerText: 'الحساب', width: 200 },
                        { field: 'amount', headerText: 'المبلغ', width: 150, format: 'N2' },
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
                        mainGrid.obj.autoFitColumns(['expenseNumber', 'expenseDate', 'account.name', 'amount', 'reference']);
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
                            state.mainTitle = 'إضافة مصروف';
                            state.id = '';
                            state.expenseNumber = '';
                            state.expenseDate = new Date();
                            state.accountId = null;
                            state.amount = 0;
                            state.reference = '';
                            state.description = '';
                            
                            expenseDateText.refresh();
                            accountDrop.refresh();
                            amountText.refresh();
                            mainModal.obj.show();
                        }

                        if (args.item.id === 'EditCustom') {
                            state.deleteMode = false;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = 'تعديل مصروف';
                                state.id = selectedRecord.id ?? '';
                                state.expenseNumber = selectedRecord.expenseNumber ?? '';
                                state.expenseDate = selectedRecord.expenseDate ? new Date(selectedRecord.expenseDate) : new Date();
                                state.accountId = selectedRecord.accountId ?? null;
                                state.amount = selectedRecord.amount ?? 0;
                                state.reference = selectedRecord.reference ?? '';
                                state.description = selectedRecord.description ?? '';
                                
                                expenseDateText.refresh();
                                accountDrop.refresh();
                                amountText.refresh();
                                mainModal.obj.show();
                            }
                        }

                        if (args.item.id === 'DeleteCustom') {
                            state.deleteMode = true;
                            if (mainGrid.obj.getSelectedRecords().length) {
                                const selectedRecord = mainGrid.obj.getSelectedRecords()[0];
                                state.mainTitle = 'حذف المصروف؟';
                                state.id = selectedRecord.id ?? '';
                                state.expenseNumber = selectedRecord.expenseNumber ?? '';
                                state.expenseDate = selectedRecord.expenseDate ? new Date(selectedRecord.expenseDate) : new Date();
                                state.accountId = selectedRecord.accountId ?? null;
                                state.amount = selectedRecord.amount ?? 0;
                                state.reference = selectedRecord.reference ?? '';
                                state.description = selectedRecord.description ?? '';
                                
                                expenseDateText.refresh();
                                accountDrop.refresh();
                                amountText.refresh();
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

        const expenseNumberText = {
            obj: null,
            create: () => {
                expenseNumberText.obj = new ej.inputs.TextBox({
                    placeholder: '[تلقائي]',
                    readonly: true
                });
                expenseNumberText.obj.appendTo(expenseNumberRef.value);
            }
        };

        const expenseDateText = {
            obj: null,
            create: () => {
                expenseDateText.obj = new ej.calendars.DatePicker({
                    placeholder: 'اختر التاريخ',
                    format: 'yyyy-MM-dd',
                    change: (e) => {
                        state.expenseDate = e.value;
                    }
                });
                expenseDateText.obj.appendTo(expenseDateRef.value);
            },
            refresh: () => {
                if (expenseDateText.obj) {
                    expenseDateText.obj.value = state.expenseDate;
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

        const referenceText = {
            obj: null,
            create: () => {
                referenceText.obj = new ej.inputs.TextBox({
                    placeholder: 'المرجع',
                });
                referenceText.obj.appendTo(referenceRef.value);
            },
            refresh: () => {
                if (referenceText.obj) {
                    referenceText.obj.value = state.reference;
                }
            }
        };

        const validateForm = function () {
            state.errors.expenseDate = '';
            state.errors.accountId = '';
            state.errors.amount = '';

            let isValid = true;

            if (!state.expenseDate) {
                state.errors.expenseDate = 'التاريخ مطلوب.';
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
                        ? await services.createMainData(state.expenseDate, state.accountId, state.amount, state.reference, state.description, StorageManager.getUserId())
                        : state.deleteMode
                            ? await services.deleteMainData(state.id, StorageManager.getUserId())
                            : await services.updateMainData(state.id, state.expenseDate, state.accountId, state.amount, state.reference, state.description, StorageManager.getUserId());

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
            () => state.expenseDate,
            (newVal, oldVal) => {
                state.errors.expenseDate = '';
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
                await SecurityManager.authorizePage(['Expenses']);
                await SecurityManager.validateToken();
                await methods.populateAccounts();
                await methods.populateMainData();
                await mainGrid.create(state.mainData);
                expenseNumberText.create();
                expenseDateText.create();
                accountDrop.create();
                amountText.create();
                referenceText.create();
                mainModal.create();
            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        return {
            mainGridRef,
            mainModalRef,
            expenseNumberRef,
            expenseDateRef,
            accountIdRef,
            amountRef,
            referenceRef,
            state,
            handler,
        };
    }
};

Vue.createApp(App).mount('#app');
