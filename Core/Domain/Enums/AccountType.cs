using System.ComponentModel;

namespace Domain.Enums;

public enum AccountType
{
    [Description("Asset")]
    Asset = 0,
    [Description("Liability")]
    Liability = 1,
    [Description("Equity")]
    Equity = 2,
    [Description("Revenue")]
    Revenue = 3,
    [Description("Expense")]
    Expense = 4
}
