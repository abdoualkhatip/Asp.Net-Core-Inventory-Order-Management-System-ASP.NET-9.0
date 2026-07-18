using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Application.Common.CQS.Queries;

namespace Application.Features.InvoiceManager.Queries;

public class GetInvoiceListResult
{
    public List<Invoice>? Data { get; init; }
}

public class GetInvoiceListQuery : IRequest<GetInvoiceListResult>
{
}

public class GetInvoiceListQueryHandler : IRequestHandler<GetInvoiceListQuery, GetInvoiceListResult>
{
    private readonly IQueryContext _context;

    public GetInvoiceListQueryHandler(IQueryContext context)
    {
        _context = context;
    }

    public async Task<GetInvoiceListResult> Handle(GetInvoiceListQuery request, CancellationToken cancellationToken)
    {
        var entities = await _context.Invoice.AsNoTracking().ToListAsync(cancellationToken);
        return new GetInvoiceListResult { Data = entities };
    }
}