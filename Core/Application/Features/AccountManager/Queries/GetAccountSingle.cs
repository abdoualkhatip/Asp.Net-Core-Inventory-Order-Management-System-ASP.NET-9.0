using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Application.Common.CQS.Queries;

namespace Application.Features.AccountManager.Queries;

public class GetAccountSingleResult
{
    public Account? Data { get; init; }
}

public class GetAccountSingleQuery : IRequest<GetAccountSingleResult>
{
    public string? Id { get; set; }
}

public class GetAccountSingleQueryHandler : IRequestHandler<GetAccountSingleQuery, GetAccountSingleResult>
{
    private readonly IQueryContext _context;

    public GetAccountSingleQueryHandler(IQueryContext context)
    {
        _context = context;
    }

    public async Task<GetAccountSingleResult> Handle(GetAccountSingleQuery request, CancellationToken cancellationToken)
    {
        var entity = await _context.Account.AsNoTracking().FirstOrDefaultAsync(x => x.Id == request.Id, cancellationToken);
        return new GetAccountSingleResult { Data = entity };
    }
}