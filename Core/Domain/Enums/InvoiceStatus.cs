using System.ComponentModel;
namespace Domain.Enums;
public enum InvoiceStatus
{
    [Description("Draft")] Draft = 0,
    [Description("Unpaid")] Unpaid = 1,
    [Description("Partial")] Partial = 2,
    [Description("Paid")] Paid = 3,
    [Description("Cancelled")] Cancelled = 4
}