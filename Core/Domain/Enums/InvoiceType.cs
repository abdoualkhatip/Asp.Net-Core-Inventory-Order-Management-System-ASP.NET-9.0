using System.ComponentModel;
namespace Domain.Enums;
public enum InvoiceType
{
    [Description("Sales")] Sales = 0,
    [Description("Purchase")] Purchase = 1
}