# Script to remove Navbar and Footer from all pages
# They're now in the root layout

$files = @(
    "c:\Users\Lenovo\Desktop\00 Projects\Recipe-Generator\app\browse\page.tsx",
    "c:\Users\Lenovo\Desktop\00 Projects\Recipe-Generator\app\generate\page.tsx",
    "c:\Users\Lenovo\Desktop\00 Projects\Recipe-Generator\app\recipes\page.tsx",
    "c:\Users\Lenovo\Desktop\00 Projects\Recipe-Generator\app\grocery\page.tsx"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        
        # Remove imports
        $content = $content -replace "import Navbar from '@/components/Navbar';\r?\n", ""
        $content = $content -replace "import Footer from '@/components/Footer';\r?\n", ""
        
        # Remove JSX tags
        $content = $content -replace "\s*<Navbar />\r?\n", ""
        $content = $content -replace "\s*<Footer />\r?\n", ""
        $content = $content -replace "\s*<>\r?\n", ""
        $content = $content -replace "\s*</>\r?\n", ""
        
        Set-Content $file -Value $content -NoNewline
        Write-Host "Updated: $file"
    }
}

Write-Host "Done!"
