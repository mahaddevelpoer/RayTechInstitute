param([Parameter(Mandatory=$true)][string]$ImageDirectory, [Parameter(Mandatory=$true)][string]$OutputDirectory)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics.Imaging, ContentType=WindowsRuntime]
$null = [Windows.Graphics.Imaging.SoftwareBitmap, Windows.Graphics.Imaging, ContentType=WindowsRuntime]
$null = [Windows.Media.Ocr.OcrEngine, Windows.Media.Ocr, ContentType=WindowsRuntime]
$null = [Windows.Globalization.Language, Windows.Globalization, ContentType=WindowsRuntime]
$taskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.IsGenericMethodDefinition -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
function Await-ScanOperation($Operation, $ResultType) {
    $task = $taskMethod.MakeGenericMethod($ResultType).Invoke($null, @($Operation))
    $task.Wait()
    return $task.Result
}
$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new('en-US'))
if ($null -eq $engine) { throw 'English OCR language unavailable' }
$null = New-Item -ItemType Directory -Force -Path $OutputDirectory
$total = 0
foreach ($file in Get-ChildItem -LiteralPath $ImageDirectory -Filter '*.jpg' | Sort-Object Name) {
    $target = Join-Path $OutputDirectory ($file.BaseName + '.json')
    if (Test-Path -LiteralPath $target) { continue }
    $source = Await-ScanOperation ([Windows.Storage.StorageFile]::GetFileFromPathAsync($file.FullName)) ([Windows.Storage.StorageFile])
    $stream = Await-ScanOperation ($source.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
    try {
        $decoder = Await-ScanOperation ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
        $scale = [Math]::Min(1, 2500.0 / [Math]::Max($decoder.PixelWidth, $decoder.PixelHeight))
        $transform = [Windows.Graphics.Imaging.BitmapTransform]::new()
        $transform.ScaledWidth = [uint32][Math]::Round($decoder.PixelWidth * $scale)
        $transform.ScaledHeight = [uint32][Math]::Round($decoder.PixelHeight * $scale)
        $bitmap = Await-ScanOperation ($decoder.GetSoftwareBitmapAsync([Windows.Graphics.Imaging.BitmapPixelFormat]::Bgra8, [Windows.Graphics.Imaging.BitmapAlphaMode]::Ignore, $transform, [Windows.Graphics.Imaging.ExifOrientationMode]::RespectExifOrientation, [Windows.Graphics.Imaging.ColorManagementMode]::DoNotColorManage)) ([Windows.Graphics.Imaging.SoftwareBitmap])
        try {
            $result = Await-ScanOperation ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])
            $lines = @($result.Lines | ForEach-Object {
                @{text=$_.Text; words=@($_.Words | ForEach-Object { @{text=$_.Text; x=$_.BoundingRect.X / $scale; y=$_.BoundingRect.Y / $scale; w=$_.BoundingRect.Width / $scale; h=$_.BoundingRect.Height / $scale} })}
            })
            $record = @{file=$file.Name; width=$decoder.PixelWidth; height=$decoder.PixelHeight; language='en-US'; textAngle=$result.TextAngle; lines=$lines}
            [IO.File]::WriteAllText($target, ($record | ConvertTo-Json -Depth 8), [Text.UTF8Encoding]::new($false))
        } finally { $bitmap.Dispose() }
    } finally { $stream.Dispose() }
    $total++
    if ($total % 20 -eq 0) { Write-Output "OCR completed: $total images" }
}
Write-Output "OCR finished: $total new images"
