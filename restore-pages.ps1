# Restore Navbar and Footer to all pages

$files = @(
    "c:\Users\Lenovo\Desktop\00 Projects\Recipe-Generator\app\browse\page.tsx",
    "c:\Users\Lenovo\Desktop\00 Projects\Recipe-Generator\app\generate\page.tsx",
    "c:\Users\Lenovo\Desktop\00 Projects\Recipe-Generator\app\recipes\page.tsx",
    "c:\Users\Lenovo\Desktop\00 Projects\Recipe-Generator\app\grocery\page.tsx"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        
        # Add imports at the top (after 'use client')
        if ($content -notmatch "import Navbar") {
            $content = $content -replace "('use client';[\r\n]+)", "`$1`nimport Navbar from '@/components/Navbar';`nimport Footer from '@/components/Footer';`n"
        }
        
        # Wrap return with <><Navbar/> and <Footer/></>
        if ($content -notmatch "<Navbar") {
            $content = $content -replace "(return \([\r\n]+\s*)", "`$1<>`n            <Navbar />`n            "
            $content = $content -replace "(\s*</\w+>[\r\n]+\s*\);)", "            <Footer />`n        </>`n    );"
        }
        
        Set-Content $file -Value $content -NoNewline
        Write-Host "Restored: $file"
    }
}

Write-Host "Done!"
