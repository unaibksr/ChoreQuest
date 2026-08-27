param(
  [int]$Size = 512,
  [string]$Out = "icon.png"
)

Add-Type -AssemblyName System.Drawing

$bmp = New-Object System.Drawing.Bitmap($Size, $Size)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias

# Background
$bg = [System.Drawing.Color]::FromArgb(255, 7, 6, 15)
$bgBrush = New-Object System.Drawing.SolidBrush($bg)
$g.FillRectangle($bgBrush, 0, 0, $Size, $Size)

# Inner border - neon green
$neonGreen = [System.Drawing.Color]::FromArgb(255, 57, 255, 20)
$borderPen = New-Object System.Drawing.Pen($neonGreen, [int]($Size / 32))
$inset = [int]($Size * 0.08)
$g.DrawRectangle($borderPen, $inset, $inset, $Size - 2*$inset, $Size - 2*$inset)

# Draw a pixel "Q" with text
$fontSize = [int]($Size * 0.55)
$font = New-Object System.Drawing.Font("Consolas", $fontSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$greenBrush = New-Object System.Drawing.SolidBrush($neonGreen)
$sf = New-Object System.Drawing.StringFormat
$sf.Alignment = [System.Drawing.StringAlignment]::Center
$sf.LineAlignment = [System.Drawing.StringAlignment]::Center
$rect = New-Object System.Drawing.RectangleF(0, [int]($Size * 0.05), $Size, $Size)
$g.DrawString("Q", $font, $greenBrush, $rect, $sf)

# Magenta sword/star accent at top right
$magenta = [System.Drawing.Color]::FromArgb(255, 255, 46, 151)
$starSize = [int]($Size * 0.12)
$starX = [int]($Size * 0.75)
$starY = [int]($Size * 0.18)
$magBrush = New-Object System.Drawing.SolidBrush($magenta)
$g.FillRectangle($magBrush, $starX, $starY, $starSize, [int]($starSize * 0.25))
$g.FillRectangle($magBrush, $starX + [int]($starSize * 0.4), $starY - [int]($starSize * 0.3), [int]($starSize * 0.25), [int]($starSize * 0.85))

# Glow effect
$glowColor = [System.Drawing.Color]::FromArgb(60, 57, 255, 20)
$glowBrush = New-Object System.Drawing.SolidBrush($glowColor)
$g.FillEllipse($glowBrush, [int]($Size * 0.2), [int]($Size * 0.3), [int]($Size * 0.6), [int]($Size * 0.5))

$bmp.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bmp.Dispose()
Write-Host "Created $Out"
