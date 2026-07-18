using Domain.Common;
using System;
namespace Domain.Entities;
public class Expense : BaseEntity
{
    public string? ExpenseNumber { get; set; }
    public DateTime ExpenseDate { get; set; }
    public string AccountId { get; set; }
    public Account? Account { get; set; }
    public double Amount { get; set; }
    public string? Reference { get; set; }
    public string? Description { get; set; }
}
