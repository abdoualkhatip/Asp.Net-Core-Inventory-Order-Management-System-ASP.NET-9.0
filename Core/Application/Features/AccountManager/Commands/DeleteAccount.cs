using Application.Common.Repositories;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Features.AccountManager.Commands;

public class DeleteAccountResult
{
    public bool Success { get; set; }
}

public class DeleteAccountCommand : IRequest<DeleteAccountResult>
{
    public string? Id { get; set; }
}

public class DeleteAccountCommandHandler : IRequestHandler<DeleteAccountCommand, DeleteAccountResult>
{
    private readonly ICommandRepository<Account> _repository;
    private readonly IUnitOfWork _unitOfWork;

    public DeleteAccountCommandHandler(ICommandRepository<Account> repository, IUnitOfWork unitOfWork)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
    }

    public async Task<DeleteAccountResult> Handle(DeleteAccountCommand request, CancellationToken cancellationToken)
    {
        var entity = await _repository.GetAsync(request.Id, cancellationToken);
        if (entity == null) throw new Exception("Account not found");

        _repository.Delete(entity);
        await _unitOfWork.SaveAsync(cancellationToken);
        return new DeleteAccountResult { Success = true };
    }
}