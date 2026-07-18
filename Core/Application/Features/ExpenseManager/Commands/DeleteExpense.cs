using Application.Common.Repositories;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Features.ExpenseManager.Commands;

public class DeleteExpenseResult
{
    public bool Success { get; set; }
}

public class DeleteExpenseCommand : IRequest<DeleteExpenseResult>
{
    public string? Id { get; set; }
}

public class DeleteExpenseCommandHandler : IRequestHandler<DeleteExpenseCommand, DeleteExpenseResult>
{
    private readonly ICommandRepository<Expense> _repository;
    private readonly IUnitOfWork _unitOfWork;

    public DeleteExpenseCommandHandler(ICommandRepository<Expense> repository, IUnitOfWork unitOfWork)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
    }

    public async Task<DeleteExpenseResult> Handle(DeleteExpenseCommand request, CancellationToken cancellationToken)
    {
        var entity = await _repository.GetAsync(request.Id, cancellationToken);
        if (entity == null) throw new Exception("Expense not found");

        _repository.Delete(entity);
        await _unitOfWork.SaveAsync(cancellationToken);
        return new DeleteExpenseResult { Success = true };
    }
}