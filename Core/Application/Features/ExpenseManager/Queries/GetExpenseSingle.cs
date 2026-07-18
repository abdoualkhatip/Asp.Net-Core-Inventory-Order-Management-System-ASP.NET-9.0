using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Application.Common.CQS.Queries;

namespace Application.Features.ExpenseManager.Queries;

public class GetExpenseSingleResult
{
    public Expense? Data { get; init; }
}

public class GetExpenseSingleQuery : IRequest<GetExpenseSingleResult>
{
    public string? Id { get; set; }
}

public class GetExpenseSingleQueryHandler : IRequestHandler<GetExpenseSingleQuery, GetExpenseSingleResult>
{
    private readonly IQueryContext _context;

    public GetExpenseSingleQueryHandler(IQueryContext context)
    {
        _context = context;
    }

    public async Task<GetExpenseSingleResult> Handle(GetExpenseSingleQuery request, CancellationToken cancellationToken)
    {
        var entity = await _context.Expense.AsNoTracking().FirstOrDefaultAsync(x => x.Id == request.Id, cancellationToken);
        return new GetExpenseSingleResult { Data = entity };
    }
}