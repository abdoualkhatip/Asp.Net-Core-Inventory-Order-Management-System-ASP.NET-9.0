using Domain.Common;
using Domain.Enums;
namespace Domain.Entities;
public class Account : BaseEntity
{
    public string? AccountCode { get; set; }
    public string? AccountName { get; set; }
    public AccountType AccountType { get; set; }
    public string? Description { get; set; }
    public bool IsCashOrBank { get; set; }
}