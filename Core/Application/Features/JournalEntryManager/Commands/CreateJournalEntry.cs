using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Features.JournalEntryManager.Commands;

public class CreateJournalEntryResult
{
    public JournalEntry? Data { get; set; }
}

public class CreateJournalEntryCommand : IRequest<CreateJournalEntryResult>
{
    // Add props here
}

public class CreateJournalEntryCommandHandler : IRequestHandler<CreateJournalEntryCommand, CreateJournalEntryResult>
{
    private readonly ICommandRepository<JournalEntry> _repository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public CreateJournalEntryCommandHandler(ICommandRepository<JournalEntry> repository, IUnitOfWork unitOfWork, IMapper mapper)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<CreateJournalEntryResult> Handle(CreateJournalEntryCommand request, CancellationToken cancellationToken)
    {
        var entity = _mapper.Map<JournalEntry>(request);
        await _repository.CreateAsync(entity, cancellationToken);
        await _unitOfWork.SaveAsync(cancellationToken);
        return new CreateJournalEntryResult { Data = entity };
    }
}