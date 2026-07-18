using Domain.Common;
using System;
namespace Domain.Entities;
public class JournalEntryLine : BaseEntity
{
    public string JournalEntryId { get; set; }
    public JournalEntry? JournalEntry { get; set; }
    public string AccountId { get; set; }
    public Account? Account { get; set; }
    public string? Description { get; set; }
    public double Debit { get; set; }
    public double Credit { get; set; }
}
