using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Application.Common.CQS.Queries;

namespace Application.Features.JournalEntryManager.Queries;

public class GetJournalEntrySingleResult
{
    public JournalEntry? Data { get; init; }
}

public class GetJournalEntrySingleQuery : IRequest<GetJournalEntrySingleResult>
{
    public string? Id { get; set; }
}

public class GetJournalEntrySingleQueryHandler : IRequestHandler<GetJournalEntrySingleQuery, GetJournalEntrySingleResult>
{
    private readonly IQueryContext _context;

    public GetJournalEntrySingleQueryHandler(IQueryContext context)
    {
        _context = context;
    }

    public async Task<GetJournalEntrySingleResult> Handle(GetJournalEntrySingleQuery request, CancellationToken cancellationToken)
    {
        var entity = await _context.JournalEntry.AsNoTracking().FirstOrDefaultAsync(x => x.Id == request.Id, cancellationToken);
        return new GetJournalEntrySingleResult { Data = entity };
    }
}