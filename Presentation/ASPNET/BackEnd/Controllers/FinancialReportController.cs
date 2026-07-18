using Application.Features.ReportManager.Queries.GetProfitLossReport;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using ASPNET.BackEnd.Common.Base;

namespace ASPNET.BackEnd.Controllers;

[Route("api/[controller]")]
[ApiController]
public class FinancialReportController : BaseApiController
{
    public FinancialReportController(ISender sender) : base(sender)
    {
    }

    [HttpGet("GetProfitLossReport")]
    [Authorize]
    public async Task<IActionResult> GetProfitLossReport()
    {
        var result = await _sender.Send(new GetProfitLossReportQuery());
        return Ok(new { code = 200, message = "Success", content = result.Data });
    }
}
