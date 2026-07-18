using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Features.ExpenseManager.Commands;

public class UpdateExpenseResult
{
    public Expense? Data { get; set; }
}

public class UpdateExpenseCommand : IRequest<UpdateExpenseResult>
{
    public string? Id { get; set; }
}

public class UpdateExpenseCommandHandler : IRequestHandler<UpdateExpenseCommand, UpdateExpenseResult>
{
    private readonly ICommandRepository<Expense> _repository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public UpdateExpenseCommandHandler(ICommandRepository<Expense> repository, IUnitOfWork unitOfWork, IMapper mapper)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<UpdateExpenseResult> Handle(UpdateExpenseCommand request, CancellationToken cancellationToken)
    {
        var entity = await _repository.GetAsync(request.Id, cancellationToken);
        if (entity == null) throw new Exception("Expense not found");
        
        _mapper.Map(request, entity);
        _repository.Update(entity);
        await _unitOfWork.SaveAsync(cancellationToken);
        return new UpdateExpenseResult { Data = entity };
    }
}