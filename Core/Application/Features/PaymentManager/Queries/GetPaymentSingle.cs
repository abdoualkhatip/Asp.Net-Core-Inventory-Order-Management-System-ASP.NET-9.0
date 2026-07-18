using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Application.Common.CQS.Queries;

namespace Application.Features.PaymentManager.Queries;

public class GetPaymentSingleResult
{
    public Payment? Data { get; init; }
}

public class GetPaymentSingleQuery : IRequest<GetPaymentSingleResult>
{
    public string? Id { get; set; }
}

public class GetPaymentSingleQueryHandler : IRequestHandler<GetPaymentSingleQuery, GetPaymentSingleResult>
{
    private readonly IQueryContext _context;

    public GetPaymentSingleQueryHandler(IQueryContext context)
    {
        _context = context;
    }

    public async Task<GetPaymentSingleResult> Handle(GetPaymentSingleQuery request, CancellationToken cancellationToken)
    {
        var entity = await _context.Payment.AsNoTracking().FirstOrDefaultAsync(x => x.Id == request.Id, cancellationToken);
        return new GetPaymentSingleResult { Data = entity };
    }
}