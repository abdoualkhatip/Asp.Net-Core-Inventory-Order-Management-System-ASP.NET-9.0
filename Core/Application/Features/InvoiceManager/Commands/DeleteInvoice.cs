using Application.Common.Repositories;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Features.InvoiceManager.Commands;

public class DeleteInvoiceResult
{
    public bool Success { get; set; }
}

public class DeleteInvoiceCommand : IRequest<DeleteInvoiceResult>
{
    public string? Id { get; set; }
}

public class DeleteInvoiceCommandHandler : IRequestHandler<DeleteInvoiceCommand, DeleteInvoiceResult>
{
    private readonly ICommandRepository<Invoice> _repository;
    private readonly IUnitOfWork _unitOfWork;

    public DeleteInvoiceCommandHandler(ICommandRepository<Invoice> repository, IUnitOfWork unitOfWork)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
    }

    public async Task<DeleteInvoiceResult> Handle(DeleteInvoiceCommand request, CancellationToken cancellationToken)
    {
        var entity = await _repository.GetAsync(request.Id, cancellationToken);
        if (entity == null) throw new Exception("Invoice not found");

        _repository.Delete(entity);
        await _unitOfWork.SaveAsync(cancellationToken);
        return new DeleteInvoiceResult { Success = true };
    }
}