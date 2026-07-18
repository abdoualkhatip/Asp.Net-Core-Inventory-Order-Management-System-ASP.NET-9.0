using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Application.Common.CQS.Queries;

namespace Application.Features.InvoiceManager.Queries;

public class GetInvoiceSingleResult
{
    public Invoice? Data { get; init; }
}

public class GetInvoiceSingleQuery : IRequest<GetInvoiceSingleResult>
{
    public string? Id { get; set; }
}

public class GetInvoiceSingleQueryHandler : IRequestHandler<GetInvoiceSingleQuery, GetInvoiceSingleResult>
{
    private readonly IQueryContext _context;

    public GetInvoiceSingleQueryHandler(IQueryContext context)
    {
        _context = context;
    }

    public async Task<GetInvoiceSingleResult> Handle(GetInvoiceSingleQuery request, CancellationToken cancellationToken)
    {
        var entity = await _context.Invoice.AsNoTracking().FirstOrDefaultAsync(x => x.Id == request.Id, cancellationToken);
        return new GetInvoiceSingleResult { Data = entity };
    }
}