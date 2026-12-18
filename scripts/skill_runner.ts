import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
