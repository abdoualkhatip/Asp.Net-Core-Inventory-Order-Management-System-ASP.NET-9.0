using System.ComponentModel;
namespace Domain.Enums;
public enum JournalEntryStatus
{
    [Description("Draft")] Draft = 0,
    [Description("Posted")] Posted = 1,
    [Description("Cancelled")] Cancelled = 2
}