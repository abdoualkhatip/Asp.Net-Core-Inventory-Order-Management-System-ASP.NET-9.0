using Domain.Common;
using Domain.Enums;
using System;
namespace Domain.Entities;
public class Invoice : BaseEntity
{
    public string? InvoiceNumber { get; set; }
    public InvoiceType InvoiceType { get; set; }
    public string? ReferenceId { get; set; }
    public DateTime InvoiceDate { get; set; }
    public DateTime DueDate { get; set; }
    public string? CustomerId { get; set; }
    public Customer? Customer { get; set; }
    public string? VendorId { get; set; }
    public Vendor? Vendor { get; set; }
    public double TotalAmount { get; set; }
    public double AmountPaid { get; set; }
    public string? Description { get; set; }
    public InvoiceStatus Status { get; set; }
}
