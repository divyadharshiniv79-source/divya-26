param(
  [int]$Port = 8080,
  [string]$Root = $PSScriptRoot
)

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".ico"  = "image/x-icon"
}

$listener = New-Object System.Net.HttpListener
$boundPort = $null

for ($p = $Port; $p -lt ($Port + 10); $p++) {
  try {
    $candidate = New-Object System.Net.HttpListener
    $candidate.Prefixes.Add("http://localhost:$p/")
    $candidate.Start()
    $listener = $candidate
    $boundPort = $p
    break
  } catch {
    # Port busy, try next
  }
}

if (-not $boundPort) {
  Write-Error "Unable to bind any port starting at $Port"
  exit 1
}

Write-Output "Lab Partner AI server listening at http://localhost:$boundPort/"
[Console]::Out.Flush()

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    $relPath = $request.Url.AbsolutePath.TrimStart("/")
    if ([string]::IsNullOrWhiteSpace($relPath)) {
      $relPath = "index.html"
    }

    $safeRel = $relPath.Replace("/", [System.IO.Path]::DirectorySeparatorChar)
    $fullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $safeRel))
    $rootFull = [System.IO.Path]::GetFullPath($Root)

    if (-not $fullPath.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $fullPath -PathType Leaf)) {
      $response.StatusCode = 404
      $bytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
      $response.Close()
      continue
    }

    $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
    $response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
    $response.StatusCode = 200
    $fileBytes = [System.IO.File]::ReadAllBytes($fullPath)
    $response.ContentLength64 = $fileBytes.Length
    $response.OutputStream.Write($fileBytes, 0, $fileBytes.Length)
    $response.Close()
  }
} finally {
  $listener.Stop()
}
