using Application.Common.Repositories;
using Application.Common.CQS.Queries;
using MediatR;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Domain.Enums;
using System.Linq;

namespace Application.Features.ReportManager.Queries.GetProfitLossReport;

public class ProfitLossReportDto
{
    public double TotalRevenue { get; set; }
    public double TotalCostOfGoodsSold { get; set; }
    public double GrossProfit => TotalRevenue - TotalCostOfGoodsSold;
    public double TotalExpenses { get; set; }
    public double NetProfit => GrossProfit - TotalExpenses;
}

public class GetProfitLossReportResult
{
    public ProfitLossReportDto? Data { get; init; }
}

public class GetProfitLossReportQuery : IRequest<GetProfitLossReportResult>
{
}

public class GetProfitLossReportQueryHandler : IRequestHandler<GetProfitLossReportQuery, GetProfitLossReportResult>
{
    private readonly IQueryContext _context;

    public GetProfitLossReportQueryHandler(IQueryContext context)
    {
        _context = context;
    }

    public async Task<GetProfitLossReportResult> Handle(GetProfitLossReportQuery request, CancellationToken cancellationToken)
    {
        // Calculate Revenue from Sales Invoices (InvoiceType = 1)
        var salesInvoices = await _context.Invoice
            .Where(x => x.InvoiceType == InvoiceType.Sales)
            .ToListAsync(cancellationToken);
        
        var totalRevenue = salesInvoices.Sum(x => x.TotalAmount);

        // Calculate COGS from Purchase Invoices (InvoiceType = 2)
        var purchaseInvoices = await _context.Invoice
            .Where(x => x.InvoiceType == InvoiceType.Purchase)
            .ToListAsync(cancellationToken);
            
        var totalCogs = purchaseInvoices.Sum(x => x.TotalAmount);

        // Calculate Expenses
        var expenses = await _context.Expense
            .ToListAsync(cancellationToken);
            
        var totalExpenses = expenses.Sum(x => x.Amount);

        var report = new ProfitLossReportDto
        {
            TotalRevenue = totalRevenue,
            TotalCostOfGoodsSold = totalCogs,
            TotalExpenses = totalExpenses
        };

        return new GetProfitLossReportResult { Data = report };
    }
}
