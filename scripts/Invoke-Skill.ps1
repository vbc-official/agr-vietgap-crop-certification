<#
.SYNOPSIS
PowerShell runner for standalone skill repository agr-vietgap-crop-certification.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/agr-vietgap-crop-certification'
)

$ErrorActionPreference = 'Stop'
$SkillId = '377'
$SkillSlug = 'agr-vietgap-crop-certification'
$RepoUrl = 'https://github.com/vbc-official/agr-vietgap-crop-certification.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin vùng sản xuất'; Detail = 'Diện tích, sơ đồ lô thửa, danh sách hộ tham gia (nếu chứng nhận nhóm), cây trồng mục tiêu và sản lượng dự kiến.' },
    @{ Field = 'Kết quả phân tích môi trường'; Detail = 'Phiếu phân tích mẫu đất, mẫu nước tưới và mẫu nước rửa sau thu hoạch (kiểm tra kim loại nặng, vi sinh vật gây hại).' },
    @{ Field = 'Danh mục vật tư đầu vào'; Detail = 'Danh sách phân bón, thuốc BVTV, giống cây trồng đang sử dụng kèm hóa đơn, nguồn gốc và hướng dẫn kỹ thuật.' },
    @{ Field = 'Cơ sở hạ tầng hiện có'; Detail = 'Hiện trạng kho chứa vật tư, hố thu gom bao bì thuốc BVTV, khu vực pha chế thuốc và nhà sơ chế đóng gói.' }
)
$Checklist = @(
    'Báo cáo đánh giá mối nguy an toàn thực phẩm vùng trồng (đất, nước, môi trường)',
    'Bộ mẫu Nhật ký đồng ruộng, Sổ theo dõi vật tư và Hồ sơ đánh giá nội bộ ICS',
    'Bảng tự kiểm tra 63 tiêu chí theo TCVN 11892-1:2017 (phân loại mức A và mức B)',
    'Sơ đồ quy hoạch kho vật tư, khu sơ chế và kế hoạch khắc phục điểm chưa đạt'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Chuẩn bị hồ sơ và nhật ký đồng ruộng đạt chứng nhận VietGAP trồng trọt'
            Category = 'Nông nghiệp, OCOP, HTX & ESG Xanh'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
