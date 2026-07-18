using Application.Common.Repositories;
using AutoMapper;
using Domain.Entities;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Features.AccountManager.Commands;

public class UpdateAccountResult
{
    public Account? Data { get; set; }
}

public class UpdateAccountCommand : IRequest<UpdateAccountResult>
{
    public string? Id { get; set; }
}

public class UpdateAccountCommandHandler : IRequestHandler<UpdateAccountCommand, UpdateAccountResult>
{
    private readonly ICommandRepository<Account> _repository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public UpdateAccountCommandHandler(ICommandRepository<Account> repository, IUnitOfWork unitOfWork, IMapper mapper)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<UpdateAccountResult> Handle(UpdateAccountCommand request, CancellationToken cancellationToken)
    {
        var entity = await _repository.GetAsync(request.Id, cancellationToken);
        if (entity == null) throw new Exception("Account not found");
        
        _mapper.Map(request, entity);
        _repository.Update(entity);
        await _unitOfWork.SaveAsync(cancellationToken);
        return new UpdateAccountResult { Data = entity };
    }
}