using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Features.JournalEntryManager.Commands;

public class UpdateJournalEntryResult
{
    public JournalEntry? Data { get; set; }
}

public class UpdateJournalEntryCommand : IRequest<UpdateJournalEntryResult>
{
    public string? Id { get; set; }
}

public class UpdateJournalEntryCommandHandler : IRequestHandler<UpdateJournalEntryCommand, UpdateJournalEntryResult>
{
    private readonly ICommandRepository<JournalEntry> _repository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public UpdateJournalEntryCommandHandler(ICommandRepository<JournalEntry> repository, IUnitOfWork unitOfWork, IMapper mapper)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<UpdateJournalEntryResult> Handle(UpdateJournalEntryCommand request, CancellationToken cancellationToken)
    {
        var entity = await _repository.GetAsync(request.Id, cancellationToken);
        if (entity == null) throw new Exception("JournalEntry not found");
        
        _mapper.Map(request, entity);
        _repository.Update(entity);
        await _unitOfWork.SaveAsync(cancellationToken);
        return new UpdateJournalEntryResult { Data = entity };
    }
}