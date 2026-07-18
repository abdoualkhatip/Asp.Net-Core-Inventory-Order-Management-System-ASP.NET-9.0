using Domain.Common;
using Domain.Enums;
using System.Collections.Generic;
using System;
namespace Domain.Entities;
public class JournalEntry : BaseEntity
{
    public string? Reference { get; set; }
    public DateTime Date { get; set; }
    public string? Description { get; set; }
    public JournalEntryStatus Status { get; set; }
    public ICollection<JournalEntryLine> JournalEntryLines { get; set; } = new List<JournalEntryLine>();
}
