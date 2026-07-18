using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Features.InvoiceManager.Commands;

public class UpdateInvoiceResult
{
    public Invoice? Data { get; set; }
}

public class UpdateInvoiceCommand : IRequest<UpdateInvoiceResult>
{
    public string? Id { get; set; }
}

public class UpdateInvoiceCommandHandler : IRequestHandler<UpdateInvoiceCommand, UpdateInvoiceResult>
{
    private readonly ICommandRepository<Invoice> _repository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public UpdateInvoiceCommandHandler(ICommandRepository<Invoice> repository, IUnitOfWork unitOfWork, IMapper mapper)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<UpdateInvoiceResult> Handle(UpdateInvoiceCommand request, CancellationToken cancellationToken)
    {
        var entity = await _repository.GetAsync(request.Id, cancellationToken);
        if (entity == null) throw new Exception("Invoice not found");
        
        _mapper.Map(request, entity);
        _repository.Update(entity);
        await _unitOfWork.SaveAsync(cancellationToken);
        return new UpdateInvoiceResult { Data = entity };
    }
}