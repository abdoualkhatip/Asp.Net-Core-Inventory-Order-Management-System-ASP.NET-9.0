using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Application.Common.CQS.Queries;

namespace Application.Features.ExpenseManager.Queries;

public class GetExpenseListResult
{
    public List<Expense>? Data { get; init; }
}

public class GetExpenseListQuery : IRequest<GetExpenseListResult>
{
}

public class GetExpenseListQueryHandler : IRequestHandler<GetExpenseListQuery, GetExpenseListResult>
{
    private readonly IQueryContext _context;

    public GetExpenseListQueryHandler(IQueryContext context)
    {
        _context = context;
    }

    public async Task<GetExpenseListResult> Handle(GetExpenseListQuery request, CancellationToken cancellationToken)
    {
        var entities = await _context.Expense.AsNoTracking().ToListAsync(cancellationToken);
        return new GetExpenseListResult { Data = entities };
    }
}