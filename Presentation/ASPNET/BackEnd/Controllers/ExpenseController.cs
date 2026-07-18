using Application.Features.ExpenseManager.Commands;
using Application.Features.ExpenseManager.Queries;
using ASPNET.BackEnd.Common.Base;
using ASPNET.BackEnd.Common.Models;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ASPNET.BackEnd.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ExpenseController : BaseApiController
{
    public ExpenseController(ISender sender) : base(sender)
    {
    }

    [Authorize]
    [HttpGet("GetExpenseList")]
    public async Task<IActionResult> GetExpenseListQuery()
    {
        var result = await _sender.Send(new GetExpenseListQuery());
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpGet("GetExpenseSingle")]
    public async Task<IActionResult> GetExpenseSingleQuery(string id)
    {
        var result = await _sender.Send(new GetExpenseSingleQuery { Id = id });
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("CreateExpense")]
    public async Task<IActionResult> CreateExpense([FromBody] CreateExpenseCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("UpdateExpense")]
    public async Task<IActionResult> UpdateExpense([FromBody] UpdateExpenseCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("DeleteExpense")]
    public async Task<IActionResult> DeleteExpense([FromBody] DeleteExpenseCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }
}



