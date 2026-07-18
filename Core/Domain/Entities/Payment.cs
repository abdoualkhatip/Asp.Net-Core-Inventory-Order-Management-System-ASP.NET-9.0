using Domain.Common;
using Domain.Enums;
using System;
namespace Domain.Entities;
public class Payment : BaseEntity
{
    public string? PaymentNumber { get; set; }
    public DateTime PaymentDate { get; set; }
    public string? InvoiceId { get; set; }
    public Invoice? Invoice { get; set; }
    public string AccountId { get; set; }
    public Account? Account { get; set; }
    public double Amount { get; set; }
    public PaymentMethod PaymentMethod { get; set; }
    public string? Reference { get; set; }
    public string? Description { get; set; }
}
