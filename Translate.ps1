$pagesPath = "f:\Asp.Net-Core-Inventory-Order-Management-System-ASP.NET-9.0\Presentation\ASPNET\FrontEnd\Pages"

$dictionary = @{
    ">Name<" = ">الاسم<"
    "'Name'" = "'الاسم'"
    " headerText: 'Name'" = " headerText: 'الاسم'"
    ">Description<" = ">الوصف<"
    "'Description'" = "'الوصف'"
    " headerText: 'Description'" = " headerText: 'الوصف'"
    ">Number<" = ">الرقم<"
    "'Number'" = "'الرقم'"
    " headerText: 'Number'" = " headerText: 'الرقم'"
    ">Street<" = ">الشارع<"
    "'Street'" = "'الشارع'"
    " headerText: 'Street'" = " headerText: 'الشارع'"
    ">City<" = ">المدينة<"
    "'City'" = "'المدينة'"
    " headerText: 'City'" = " headerText: 'المدينة'"
    ">State<" = ">الولاية/المقاطعة<"
    "'State'" = "'الولاية/المقاطعة'"
    " headerText: 'State'" = " headerText: 'الولاية/المقاطعة'"
    ">Zip Code<" = ">الرمز البريدي<"
    "'Zip Code'" = "'الرمز البريدي'"
    " headerText: 'Zip Code'" = " headerText: 'الرمز البريدي'"
    ">Country<" = ">البلد<"
    "'Country'" = "'البلد'"
    " headerText: 'Country'" = " headerText: 'البلد'"
    ">Phone Number<" = ">رقم الهاتف<"
    "'Phone Number'" = "'رقم الهاتف'"
    " headerText: 'Phone Number'" = " headerText: 'رقم الهاتف'"
    ">Email Address<" = ">البريد الإلكتروني<"
    "'Email Address'" = "'البريد الإلكتروني'"
    " headerText: 'Email Address'" = " headerText: 'البريد الإلكتروني'"
    ">Website<" = ">الموقع الإلكتروني<"
    "'Website'" = "'الموقع الإلكتروني'"
    " headerText: 'Website'" = " headerText: 'الموقع الإلكتروني'"
    ">Add<" = ">إضافة<"
    "'Add'" = "'إضافة'"
    " text: 'Add'" = " text: 'إضافة'"
    ">Edit<" = ">تعديل<"
    "'Edit'" = "'تعديل'"
    " text: 'Edit'" = " text: 'تعديل'"
    ">Delete<" = ">حذف<"
    "'Delete'" = "'حذف'"
    " text: 'Delete'" = " text: 'حذف'"
    ">Close<" = ">إغلاق<"
    "'Close'" = "'إغلاق'"
    ">Save<" = ">حفظ<"
    "'Save'" = "'حفظ'"
    ">Main Info<" = ">المعلومات الأساسية<"
    "'Main Info'" = "'المعلومات الأساسية'"
    ">Address<" = ">العنوان<"
    "'Address'" = "'العنوان'"
    ">Communication<" = ">التواصل<"
    "'Communication'" = "'التواصل'"
    ">Social Media<" = ">التواصل الاجتماعي<"
    "'Social Media'" = "'التواصل الاجتماعي'"
    " headerText: 'Created At UTC'" = " headerText: 'تاريخ الإنشاء'"
    "'Created At UTC'" = "'تاريخ الإنشاء'"
    ">Customer Group<" = ">مجموعة العملاء<"
    "'Customer Group'" = "'مجموعة العملاء'"
    " headerText: 'Customer Group'" = " headerText: 'مجموعة العملاء'"
    ">Customer Category<" = ">تصنيف العملاء<"
    "'Customer Category'" = "'تصنيف العملاء'"
    " headerText: 'Customer Category'" = " headerText: 'تصنيف العملاء'"
    ">Vendor Group<" = ">مجموعة الموردين<"
    "'Vendor Group'" = "'مجموعة الموردين'"
    " headerText: 'Vendor Group'" = " headerText: 'مجموعة الموردين'"
    ">Vendor Category<" = ">تصنيف الموردين<"
    "'Vendor Category'" = "'تصنيف الموردين'"
    " headerText: 'Vendor Category'" = " headerText: 'تصنيف الموردين'"
    ">Status<" = ">الحالة<"
    "'Status'" = "'الحالة'"
    " headerText: 'Status'" = " headerText: 'الحالة'"
    ">Total<" = ">الإجمالي<"
    "'Total'" = "'الإجمالي'"
    " headerText: 'Total'" = " headerText: 'الإجمالي'"
    ">Quantity<" = ">الكمية<"
    "'Quantity'" = "'الكمية'"
    " headerText: 'Quantity'" = " headerText: 'الكمية'"
    ">Price<" = ">السعر<"
    "'Price'" = "'السعر'"
    " headerText: 'Price'" = " headerText: 'السعر'"
    ">Discount<" = ">الخصم<"
    "'Discount'" = "'الخصم'"
    " headerText: 'Discount'" = " headerText: 'الخصم'"
    ">Tax<" = ">الضريبة<"
    "'Tax'" = "'الضريبة'"
    " headerText: 'Tax'" = " headerText: 'الضريبة'"
    " text: 'Manage Contact'" = " text: 'إدارة جهات الاتصال'"
    ">Manage Contact<" = ">إدارة جهات الاتصال<"
    " text: 'Save Successful'" = " text: 'تم الحفظ بنجاح'"
    " title: 'Save Successful'" = " title: 'تم الحفظ بنجاح'"
    " text: 'Delete Successful'" = " text: 'تم الحذف بنجاح'"
    " title: 'Delete Successful'" = " title: 'تم الحذف بنجاح'"
    "'Form will be closed...'" = "'سيتم إغلاق النموذج...'"
    " enablePersistence: false," = " enablePersistence: false, enableRtl: true,"
}

# Translate all .cshtml and .js files
$files = Get-ChildItem -Path $pagesPath -Include *.cshtml, *.js -Recurse -File
foreach ($file in $files) {
    if ($file.FullName -match "\\Shared\\") {
        continue
    }

    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    $modified = $false

    foreach ($key in $dictionary.Keys) {
        if ($content -match [regex]::Escape($key)) {
            $content = $content -replace [regex]::Escape($key), $dictionary[$key]
            $modified = $true
        }
    }

    if ($modified) {
        Set-Content -Path $file.FullName -Value $content -Encoding UTF8
    }
}
Write-Host "Translation completed!"
