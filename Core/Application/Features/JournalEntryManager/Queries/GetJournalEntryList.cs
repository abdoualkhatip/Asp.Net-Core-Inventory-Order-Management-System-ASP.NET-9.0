using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Application.Common.CQS.Queries;

namespace Application.Features.JournalEntryManager.Queries;

public class GetJournalEntryListResult
{
    public List<JournalEntry>? Data { get; init; }
}

public class GetJournalEntryListQuery : IRequest<GetJournalEntryListResult>
{
}

public class GetJournalEntryListQueryHandler : IRequestHandler<GetJournalEntryListQuery, GetJournalEntryListResult>
{
    private readonly IQueryContext _context;

    public GetJournalEntryListQueryHandler(IQueryContext context)
    {
        _context = context;
    }

    public async Task<GetJournalEntryListResult> Handle(GetJournalEntryListQuery request, CancellationToken cancellationToken)
    {
        var entities = await _context.JournalEntry.AsNoTracking().ToListAsync(cancellationToken);
        return new GetJournalEntryListResult { Data = entities };
    }
}