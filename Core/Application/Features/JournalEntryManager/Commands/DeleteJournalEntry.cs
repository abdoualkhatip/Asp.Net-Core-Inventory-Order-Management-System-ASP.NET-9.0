using Application.Common.Repositories;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Features.JournalEntryManager.Commands;

public class DeleteJournalEntryResult
{
    public bool Success { get; set; }
}

public class DeleteJournalEntryCommand : IRequest<DeleteJournalEntryResult>
{
    public string? Id { get; set; }
}

public class DeleteJournalEntryCommandHandler : IRequestHandler<DeleteJournalEntryCommand, DeleteJournalEntryResult>
{
    private readonly ICommandRepository<JournalEntry> _repository;
    private readonly IUnitOfWork _unitOfWork;

    public DeleteJournalEntryCommandHandler(ICommandRepository<JournalEntry> repository, IUnitOfWork unitOfWork)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
    }

    public async Task<DeleteJournalEntryResult> Handle(DeleteJournalEntryCommand request, CancellationToken cancellationToken)
    {
        var entity = await _repository.GetAsync(request.Id, cancellationToken);
        if (entity == null) throw new Exception("JournalEntry not found");

        _repository.Delete(entity);
        await _unitOfWork.SaveAsync(cancellationToken);
        return new DeleteJournalEntryResult { Success = true };
    }
}