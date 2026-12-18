#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="377"
SKILL_SLUG="agr-vietgap-crop-certification"
REPO_URL="https://github.com/vbc-official/agr-vietgap-crop-certification.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin vùng sản xuất" "Diện tích, sơ đồ lô thửa, danh sách hộ tham gia (nếu chứng nhận nhóm), cây trồng mục tiêu và sản lượng dự kiến."
  printf '  - %s: %s\n' "Kết quả phân tích môi trường" "Phiếu phân tích mẫu đất, mẫu nước tưới và mẫu nước rửa sau thu hoạch (kiểm tra kim loại nặng, vi sinh vật gây hại)."
  printf '  - %s: %s\n' "Danh mục vật tư đầu vào" "Danh sách phân bón, thuốc BVTV, giống cây trồng đang sử dụng kèm hóa đơn, nguồn gốc và hướng dẫn kỹ thuật."
  printf '  - %s: %s\n' "Cơ sở hạ tầng hiện có" "Hiện trạng kho chứa vật tư, hố thu gom bao bì thuốc BVTV, khu vực pha chế thuốc và nhà sơ chế đóng gói."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Báo cáo đánh giá mối nguy an toàn thực phẩm vùng trồng (đất, nước, môi trường)"
  printf '%s\n' "2. [ ] Bộ mẫu Nhật ký đồng ruộng, Sổ theo dõi vật tư và Hồ sơ đánh giá nội bộ ICS"
  printf '%s\n' "3. [ ] Bảng tự kiểm tra 63 tiêu chí theo TCVN 11892-1:2017 (phân loại mức A và mức B)"
  printf '%s\n' "4. [ ] Sơ đồ quy hoạch kho vật tư, khu sơ chế và kế hoạch khắc phục điểm chưa đạt"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
