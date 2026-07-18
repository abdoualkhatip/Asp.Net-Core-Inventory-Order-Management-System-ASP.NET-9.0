using Application.Common.Repositories;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Features.PaymentManager.Commands;

public class DeletePaymentResult
{
    public bool Success { get; set; }
}

public class DeletePaymentCommand : IRequest<DeletePaymentResult>
{
    public string? Id { get; set; }
}

public class DeletePaymentCommandHandler : IRequestHandler<DeletePaymentCommand, DeletePaymentResult>
{
    private readonly ICommandRepository<Payment> _repository;
    private readonly IUnitOfWork _unitOfWork;

    public DeletePaymentCommandHandler(ICommandRepository<Payment> repository, IUnitOfWork unitOfWork)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
    }

    public async Task<DeletePaymentResult> Handle(DeletePaymentCommand request, CancellationToken cancellationToken)
    {
        var entity = await _repository.GetAsync(request.Id, cancellationToken);
        if (entity == null) throw new Exception("Payment not found");

        _repository.Delete(entity);
        await _unitOfWork.SaveAsync(cancellationToken);
        return new DeletePaymentResult { Success = true };
    }
}