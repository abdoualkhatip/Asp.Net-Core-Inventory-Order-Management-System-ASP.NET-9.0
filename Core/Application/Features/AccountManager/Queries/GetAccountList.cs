using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Application.Common.CQS.Queries;

namespace Application.Features.AccountManager.Queries;

public class GetAccountListResult
{
    public List<Account>? Data { get; init; }
}

public class GetAccountListQuery : IRequest<GetAccountListResult>
{
}

public class GetAccountListQueryHandler : IRequestHandler<GetAccountListQuery, GetAccountListResult>
{
    private readonly IQueryContext _context;

    public GetAccountListQueryHandler(IQueryContext context)
    {
        _context = context;
    }

    public async Task<GetAccountListResult> Handle(GetAccountListQuery request, CancellationToken cancellationToken)
    {
        var entities = await _context.Account.AsNoTracking().ToListAsync(cancellationToken);
        return new GetAccountListResult { Data = entities };
    }
}