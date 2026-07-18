using Application.Features.PaymentManager.Commands;
using Application.Features.PaymentManager.Queries;
using ASPNET.BackEnd.Common.Base;
using ASPNET.BackEnd.Common.Models;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ASPNET.BackEnd.Controllers;

[Route("api/[controller]")]
[ApiController]
public class PaymentController : BaseApiController
{
    public PaymentController(ISender sender) : base(sender)
    {
    }

    [Authorize]
    [HttpGet("GetPaymentList")]
    public async Task<IActionResult> GetPaymentListQuery()
    {
        var result = await _sender.Send(new GetPaymentListQuery());
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpGet("GetPaymentSingle")]
    public async Task<IActionResult> GetPaymentSingleQuery(string id)
    {
        var result = await _sender.Send(new GetPaymentSingleQuery { Id = id });
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("CreatePayment")]
    public async Task<IActionResult> CreatePayment([FromBody] CreatePaymentCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("UpdatePayment")]
    public async Task<IActionResult> UpdatePayment([FromBody] UpdatePaymentCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("DeletePayment")]
    public async Task<IActionResult> DeletePayment([FromBody] DeletePaymentCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }
}



