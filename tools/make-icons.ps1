# يولّد أيقونات PNG للتطبيق من الصفر باستخدام System.Drawing (بدون مكتبات خارجية).
# التشغيل:  powershell -ExecutionPolicy Bypass -File tools/make-icons.ps1

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $root "icons"
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }

function New-RoundedPath([float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
    $p = New-Object System.Drawing.Drawing2D.GraphicsPath
    if ($r -le 0) {
        $p.AddRectangle((New-Object System.Drawing.RectangleF($x, $y, $w, $h)))
        return $p
    }
    $d = $r * 2
    $p.AddArc($x, $y, $d, $d, 180, 90)
    $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
    $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
    $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
    $p.CloseFigure()
    return $p
}

function New-Icon([int]$size, [string]$file, [bool]$maskable) {
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.Clear([System.Drawing.Color]::Transparent)

    $scale = $size / 512.0

    # خلفية مستديرة متدرجة
    $radius = if ($maskable) { 0 } else { 116 * $scale }
    $bgPath = New-RoundedPath 0 0 $size $size $radius
    $rectF = New-Object System.Drawing.RectangleF(0, 0, $size, $size)
    $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rectF,
        [System.Drawing.Color]::FromArgb(59, 130, 246),
        [System.Drawing.Color]::FromArgb(30, 64, 175), 45.0)
    $g.FillPath($brush, $bgPath)
    $brush.Dispose()

    # محتوى الأيقونة: يُصغّر داخل منطقة آمنة إذا كانت maskable
    $inner = if ($maskable) { 0.78 } else { 1.0 }
    $off = ($size - ($size * $inner)) / 2.0
    $g.TranslateTransform([float]$off, [float]$off)
    $g.ScaleTransform([float]$inner, [float]$inner)

    # درجة توهج دائرية
    $glow = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(16, 255, 255, 255))
    $g.FillEllipse($glow, (330 * $scale), (-60 * $scale), (300 * $scale), (300 * $scale))
    $glow.Dispose()

    # فقاعة الكلام (بيضاء)
    $bubble = New-Object System.Drawing.Drawing2D.GraphicsPath
    $bx = 96 * $scale; $by = 140 * $scale; $bw = 320 * $scale; $bh = 200 * $scale; $br = 56 * $scale
    $d = $br * 2
    $bubble.AddArc($bx, $by, $d, $d, 180, 90)
    $bubble.AddArc($bx + $bw - $d, $by, $d, $d, 270, 90)
    # أسفل يمين ثم الذيل
    $bubble.AddArc($bx + $bw - $d, $by + $bh - $d, $d, $d, 0, 90)
    $bubble.AddLine(($bx + $bw - $br), ($by + $bh), (252 * $scale), (340 * $scale))
    $bubble.AddLine((252 * $scale), (340 * $scale), (188 * $scale), (386 * $scale))
    $bubble.AddLine((188 * $scale), (386 * $scale), (188 * $scale), (340 * $scale))
    $bubble.AddLine((188 * $scale), (340 * $scale), ($bx + $br), ($by + $bh))
    $bubble.AddArc($bx, $by + $bh - $d, $d, $d, 90, 90)
    $bubble.CloseFigure()
    $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 255, 255))
    $g.FillPath($white, $bubble)
    $white.Dispose()

    # سطور النص
    $blue = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(37, 99, 235))
    $line1 = New-RoundedPath (152 * $scale) (196 * $scale) (208 * $scale) (24 * $scale) (12 * $scale)
    $g.FillPath($blue, $line1)
    $blue.Dispose()

    $soft = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(147, 180, 238))
    $line2 = New-RoundedPath (152 * $scale) (238 * $scale) (140 * $scale) (24 * $scale) (12 * $scale)
    $g.FillPath($soft, $line2)
    $soft.Dispose()

    $soft2 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(199, 217, 245))
    $line3 = New-RoundedPath (152 * $scale) (280 * $scale) (170 * $scale) (24 * $scale) (12 * $scale)
    $g.FillPath($soft2, $line3)
    $soft2.Dispose()

    # دائرة برتقالية + علامة زائد
    $orange = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(245, 158, 11))
    $g.FillEllipse($orange, (366 * $scale), (78 * $scale), (84 * $scale), (84 * $scale))
    $orange.Dispose()
    $ring = New-Object System.Drawing.Pen([System.Drawing.Color]::White, [float](12 * $scale))
    $g.DrawEllipse($ring, (366 * $scale), (78 * $scale), (84 * $scale), (84 * $scale))
    $ring.Dispose()
    $plus = New-Object System.Drawing.Drawing2D.GraphicsPath
    $cx = 408 * $scale; $cy = 120 * $scale; $rr = 19 * $scale
    $k = 0.3
    $pts = @(
        (New-Object System.Drawing.PointF($cx, ($cy - $rr))),
        (New-Object System.Drawing.PointF(($cx + $rr * $k), ($cy - $rr * $k))),
        (New-Object System.Drawing.PointF(($cx + $rr), $cy)),
        (New-Object System.Drawing.PointF(($cx + $rr * $k), ($cy + $rr * $k))),
        (New-Object System.Drawing.PointF($cx, ($cy + $rr))),
        (New-Object System.Drawing.PointF(($cx - $rr * $k), ($cy + $rr * $k))),
        (New-Object System.Drawing.PointF(($cx - $rr), $cy)),
        (New-Object System.Drawing.PointF(($cx - $rr * $k), ($cy - $rr * $k)))
    )
    $plus.AddPolygon($pts)
    $spark = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $g.FillPath($spark, $plus)
    $spark.Dispose()
    $plus.Dispose()

    $g.ResetTransform()
    $path = Join-Path $outDir $file
    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
    Write-Host "  + $file"
}

Write-Host "Generating Lingua icons..."
New-Icon 192 "icon-192.png" $false
New-Icon 512 "icon-512.png" $false
New-Icon 512 "icon-maskable-512.png" $true
New-Icon 180 "apple-touch-icon.png" $false
Write-Host "Done."
