const App = {
    setup() {
        const state = Vue.reactive({
            isLoading: true,
            reportData: {
                totalRevenue: 0,
                totalCostOfGoodsSold: 0,
                grossProfit: 0,
                totalExpenses: 0,
                netProfit: 0
            }
        });

        const services = {
            getReportData: async () => {
                try {
                    const response = await AxiosManager.get('/FinancialReport/GetProfitLossReport', {});
                    return response;
                } catch (error) {
                    throw error;
                }
            }
        };

        const methods = {
            loadReport: async () => {
                state.isLoading = true;
                try {
                    const response = await services.getReportData();
                    if (response?.data?.content) {
                        state.reportData = response.data.content;
                    }
                } catch (e) {
                    Swal.fire({
                        icon: 'error',
                        title: 'خطأ',
                        text: 'حدث خطأ أثناء تحميل التقرير.'
                    });
                    console.error('load report error:', e);
                } finally {
                    state.isLoading = false;
                }
            }
        };

        Vue.onMounted(async () => {
            try {
                await SecurityManager.authorizePage(['FinancialReports']);
                await SecurityManager.validateToken();
                await methods.loadReport();
            } catch (e) {
                console.error('page init error:', e);
            } finally {
                
            }
        });

        return {
            state,
            methods
        };
    }
};

Vue.createApp(App).mount('#app');
