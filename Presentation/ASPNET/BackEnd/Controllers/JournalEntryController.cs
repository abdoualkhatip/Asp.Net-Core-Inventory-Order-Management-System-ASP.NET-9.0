using Application.Features.JournalEntryManager.Commands;
using Application.Features.JournalEntryManager.Queries;
using ASPNET.BackEnd.Common.Base;
using ASPNET.BackEnd.Common.Models;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ASPNET.BackEnd.Controllers;

[Route("api/[controller]")]
[ApiController]
public class JournalEntryController : BaseApiController
{
    public JournalEntryController(ISender sender) : base(sender)
    {
    }

    [Authorize]
    [HttpGet("GetJournalEntryList")]
    public async Task<IActionResult> GetJournalEntryListQuery()
    {
        var result = await _sender.Send(new GetJournalEntryListQuery());
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpGet("GetJournalEntrySingle")]
    public async Task<IActionResult> GetJournalEntrySingleQuery(string id)
    {
        var result = await _sender.Send(new GetJournalEntrySingleQuery { Id = id });
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("CreateJournalEntry")]
    public async Task<IActionResult> CreateJournalEntry([FromBody] CreateJournalEntryCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("UpdateJournalEntry")]
    public async Task<IActionResult> UpdateJournalEntry([FromBody] UpdateJournalEntryCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }

    [Authorize]
    [HttpPost("DeleteJournalEntry")]
    public async Task<IActionResult> DeleteJournalEntry([FromBody] DeleteJournalEntryCommand command)
    {
        var result = await _sender.Send(command);
        return Ok(new { code = 200, message = "Success", content = result });
    }
}



