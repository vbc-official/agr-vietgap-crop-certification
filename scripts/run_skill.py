#!/usr/bin/env python3
"""Python runner and input validator for agr-vietgap-crop-certification."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "377",
  "slug": "agr-vietgap-crop-certification",
  "title": "Chuẩn bị hồ sơ và nhật ký đồng ruộng đạt chứng nhận VietGAP trồng trọt",
  "description": "Hướng dẫn thiết lập quy trình canh tác, hệ thống sổ sách nhật ký đồng ruộng, kiểm soát phân bón thuốc BVTV, lấy mẫu đất nước và chuẩn bị đánh giá chứng nhận VietGAP trồng trọt theo TCVN 11892-1:2017.",
  "category": "Nông nghiệp, OCOP, HTX & ESG Xanh",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Thông tin vùng sản xuất",
      "detail": "Diện tích, sơ đồ lô thửa, danh sách hộ tham gia (nếu chứng nhận nhóm), cây trồng mục tiêu và sản lượng dự kiến."
    },
    {
      "field": "Kết quả phân tích môi trường",
      "detail": "Phiếu phân tích mẫu đất, mẫu nước tưới và mẫu nước rửa sau thu hoạch (kiểm tra kim loại nặng, vi sinh vật gây hại)."
    },
    {
      "field": "Danh mục vật tư đầu vào",
      "detail": "Danh sách phân bón, thuốc BVTV, giống cây trồng đang sử dụng kèm hóa đơn, nguồn gốc và hướng dẫn kỹ thuật."
    },
    {
      "field": "Cơ sở hạ tầng hiện có",
      "detail": "Hiện trạng kho chứa vật tư, hố thu gom bao bì thuốc BVTV, khu vực pha chế thuốc và nhà sơ chế đóng gói."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Đánh giá mối nguy vùng trồng và điều kiện cơ sở hạ tầng",
      "actions": [
        "Khảo sát lịch sử sử dụng đất và các nguồn gây ô nhiễm xung quanh (khu công nghiệp, bãi rác, nước thải chăn nuôi) để lập Báo cáo đánh giá mối nguy.",
        "Bố trí tách biệt kho phân bón, kho thuốc BVTV (có khóa, thông gió, chống tràn), nhà vệ sinh và điểm thu gom vỏ bao bì thuốc BVTV đã qua sử dụng."
      ]
    },
    {
      "stepTitle": "Lấy mẫu kiểm nghiệm đất, nước và xây dựng quy trình kỹ thuật",
      "actions": [
        "Gửi mẫu đất trồng và nguồn nước tưới đến phòng thí nghiệm đạt chuẩn để kiểm tra các chỉ tiêu kim loại nặng (As, Cd, Pb, Hg) và E.coli theo ngưỡng cho phép.",
        "Soạn thảo Quy trình canh tác chuẩn (SOP) phù hợp từng giai đoạn sinh trưởng và hướng dẫn sử dụng thuốc BVTV theo nguyên tắc 4 đúng."
      ]
    },
    {
      "stepTitle": "Thiết lập hệ thống nhật ký đồng ruộng và mã lô sản xuất",
      "actions": [
        "Cấp mã số lô/thửa cho từng khu vực hoặc từng hộ thành viên để đảm bảo khả năng truy xuất nguồn gốc ngược.",
        "Hướng dẫn nông dân ghi chép hàng ngày vào Nhật ký sản xuất: ngày làm đất, gieo trồng, bón phân (loại, liều lượng), phun thuốc (hoạt chất, thời gian cách ly PHI), thu hoạch."
      ]
    },
    {
      "stepTitle": "Xây dựng hệ thống quản lý chất lượng nội bộ (QMS) nếu chứng nhận nhóm",
      "actions": [
        "Thành lập Ban kiểm tra nội bộ (ICS), ban hành quy chế hoạt động tổ hợp tác/HTX và thực hiện đánh giá nội bộ 100% số hộ trước khi mời tổ chức chứng nhận.",
        "Lưu giữ hồ sơ đào tạo tập huấn an toàn lao động, sơ cấp cứu và hướng dẫn xử lý khi có sự cố ngộ độc hoặc dư lượng vượt ngưỡng."
      ]
    },
    {
      "stepTitle": "Chuẩn bị đánh giá chứng nhận và khắc phục điểm không phù hợp",
      "actions": [
        "Nộp hồ sơ đăng ký tới Tổ chức chứng nhận VietGAP được Bộ NN&PTNT chỉ định và phối hợp tiếp đoàn đánh giá thực địa, lấy mẫu sản phẩm kiểm tra dư lượng.",
        "Thực hiện hành động khắc phục (CAPA) đối với các lỗi được chỉ ra trong thời hạn quy định để được cấp Giấy chứng nhận VietGAP (hiệu lực tối đa 3 năm)."
      ]
    }
  ],
  "rules": [
    "TCVN 11892-1:2017 gồm 63 tiêu chí đánh giá (mức A - bắt buộc đạt 100%, mức B - phải đạt tối thiểu 90%). Chỉ cần trượt 1 tiêu chí mức A sẽ không được cấp chứng nhận.",
    "Thời gian cách ly (PHI - Pre-Harvest Interval): Khoảng thời gian tối thiểu từ lần phun thuốc BVTV cuối cùng đến ngày thu hoạch phải bằng hoặc lớn hơn khuyến cáo trên nhãn thuốc.",
    "Tỷ lệ đánh giá mẫu hộ trong chứng nhận nhóm (Option 2): Thường lấy căn bậc hai của tổng số hộ (sqrt(N)) do tổ chức chứng nhận thực hiện, nhưng đánh giá nội bộ ICS phải phủ 100% hộ."
  ],
  "pitfalls": [
    "Ghi nhật ký đồng ruộng đối phó kiểu hồi ký (cuối tháng mới viết dồn một lượt), nét chữ và ngày tháng không khớp với hóa đơn mua vật tư hoặc chu kỳ sinh trưởng cây.",
    "Sử dụng thuốc BVTV ngoài danh mục được phép sử dụng tại Việt Nam hoặc thuốc không rõ nguồn gốc, không tuân thủ thời gian cách ly.",
    "Vỏ chai, bao bì thuốc BVTV sau khi dùng bị vứt bừa bãi ra kênh mương thay vì bỏ vào bể thu gom chuyên dụng có nắp đậy."
  ],
  "checklist": [
    "Báo cáo đánh giá mối nguy an toàn thực phẩm vùng trồng (đất, nước, môi trường)",
    "Bộ mẫu Nhật ký đồng ruộng, Sổ theo dõi vật tư và Hồ sơ đánh giá nội bộ ICS",
    "Bảng tự kiểm tra 63 tiêu chí theo TCVN 11892-1:2017 (phân loại mức A và mức B)",
    "Sơ đồ quy hoạch kho vật tư, khu sơ chế và kế hoạch khắc phục điểm chưa đạt"
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
