using Application.Features.AccountManager.Commands;
using Application.Features.AccountManager.Queries;
using ASPNET.BackEnd.Common.Base;
using ASPNET.BackEnd.Common.Models;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ASPNET.BackEnd.Controllers;

[Route("api/[controller]")]
[ApiController]
public class AccountController : BaseApiController
{
    public AccountController(ISender sender) : base(sender)
    {
    }

    [Authorize]
    [HttpGet("GetAccountList")]
    public async Task<IActionResult> GetAccountListQuery()
    {
        var result = await _sender.Send(new GetAccountListQuery());
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpGet("GetAccountSingle")]
    public async Task<IActionResult> GetAccountSingleQuery(string id)
    {
        var result = await _sender.Send(new GetAccountSingleQuery { Id = id });
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("CreateAccount")]
    public async Task<IActionResult> CreateAccount([FromBody] CreateAccountCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("UpdateAccount")]
    public async Task<IActionResult> UpdateAccount([FromBody] UpdateAccountCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("DeleteAccount")]
    public async Task<IActionResult> DeleteAccount([FromBody] DeleteAccountCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }
}



