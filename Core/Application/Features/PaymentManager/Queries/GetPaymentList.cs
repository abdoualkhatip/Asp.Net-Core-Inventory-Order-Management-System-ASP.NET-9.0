using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Application.Common.CQS.Queries;

namespace Application.Features.PaymentManager.Queries;

public class GetPaymentListResult
{
    public List<Payment>? Data { get; init; }
}

public class GetPaymentListQuery : IRequest<GetPaymentListResult>
{
}

public class GetPaymentListQueryHandler : IRequestHandler<GetPaymentListQuery, GetPaymentListResult>
{
    private readonly IQueryContext _context;

    public GetPaymentListQueryHandler(IQueryContext context)
    {
        _context = context;
    }

    public async Task<GetPaymentListResult> Handle(GetPaymentListQuery request, CancellationToken cancellationToken)
    {
        var entities = await _context.Payment.AsNoTracking().ToListAsync(cancellationToken);
        return new GetPaymentListResult { Data = entities };
    }
}