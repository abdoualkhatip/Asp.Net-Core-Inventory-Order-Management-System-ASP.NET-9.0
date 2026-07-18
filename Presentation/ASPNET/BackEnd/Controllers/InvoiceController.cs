using Application.Features.InvoiceManager.Commands;
using Application.Features.InvoiceManager.Queries;
using ASPNET.BackEnd.Common.Base;
using ASPNET.BackEnd.Common.Models;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ASPNET.BackEnd.Controllers;

[Route("api/[controller]")]
[ApiController]
public class InvoiceController : BaseApiController
{
    public InvoiceController(ISender sender) : base(sender)
    {
    }

    [Authorize]
    [HttpGet("GetInvoiceList")]
    public async Task<IActionResult> GetInvoiceListQuery()
    {
        var result = await _sender.Send(new GetInvoiceListQuery());
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpGet("GetInvoiceSingle")]
    public async Task<IActionResult> GetInvoiceSingleQuery(string id)
    {
        var result = await _sender.Send(new GetInvoiceSingleQuery { Id = id });
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("CreateInvoice")]
    public async Task<IActionResult> CreateInvoice([FromBody] CreateInvoiceCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("UpdateInvoice")]
    public async Task<IActionResult> UpdateInvoice([FromBody] UpdateInvoiceCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("DeleteInvoice")]
    public async Task<IActionResult> DeleteInvoice([FromBody] DeleteInvoiceCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }
}



