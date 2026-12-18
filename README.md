# Chuẩn bị hồ sơ và nhật ký đồng ruộng đạt chứng nhận VietGAP trồng trọt

> **Nhóm chuyên môn:** Nông nghiệp, OCOP, HTX & ESG Xanh | **Kho độc lập:** `vbc-official/agr-vietgap-crop-certification` | **Giấy phép:** MIT

Hướng dẫn thiết lập quy trình canh tác, hệ thống sổ sách nhật ký đồng ruộng, kiểm soát phân bón thuốc BVTV, lấy mẫu đất nước và chuẩn bị đánh giá chứng nhận VietGAP trồng trọt theo TCVN 11892-1:2017.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Chuẩn bị hồ sơ và nhật ký đồng ruộng đạt chứng nhận VietGAP trồng trọt** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Trang trại, tổ hợp tác hoặc hợp tác xã trồng cây ăn quả, rau màu, lúa, chè cần đạt chứng nhận VietGAP để đưa hàng vào siêu thị và bếp ăn tập thể.
- Cần chuẩn hóa bộ nhật ký đồng ruộng, sổ theo dõi vật tư đầu vào và quy trình thu hoạch cho nhóm nhiều hộ nông dân sản xuất liên kết.
- Chuẩn bị tái đánh giá hoặc đánh giá giám sát thường niên VietGAP và khắc phục các điểm không phù hợp (NC).

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `agr-vietgap-crop-certification` để thực hiện: Chuẩn bị hồ sơ và nhật ký đồng ruộng đạt chứng nhận VietGAP trồng trọt."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Chuẩn bị hồ sơ và nhật ký đồng ruộng đạt chứng nhận VietGAP trồng trọt."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Chuẩn bị hồ sơ và nhật ký đồng ruộng đạt chứng nhận VietGAP trồng trọt."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- TCVN 11892-1:2017 - Thực hành nông nghiệp tốt (VietGAP) - Phần 1: Trồng trọt.
- Thông tư 48/2012/TT-BNNPTNT quy định về chứng nhận sản phẩm thủy sản, trồng trọt, chăn nuôi được sản xuất, sơ chế phù hợp với Quy trình thực hành sản xuất nông nghiệp tốt.
- Luật Trồng trọt 2018 và Luật Bảo vệ và Kiểm dịch thực vật 2013 về quản lý phân bón, thuốc bảo vệ thực vật và an toàn lao động nông nghiệp.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin vùng sản xuất** | Diện tích, sơ đồ lô thửa, danh sách hộ tham gia (nếu chứng nhận nhóm), cây trồng mục tiêu và sản lượng dự kiến. |
| **Kết quả phân tích môi trường** | Phiếu phân tích mẫu đất, mẫu nước tưới và mẫu nước rửa sau thu hoạch (kiểm tra kim loại nặng, vi sinh vật gây hại). |
| **Danh mục vật tư đầu vào** | Danh sách phân bón, thuốc BVTV, giống cây trồng đang sử dụng kèm hóa đơn, nguồn gốc và hướng dẫn kỹ thuật. |
| **Cơ sở hạ tầng hiện có** | Hiện trạng kho chứa vật tư, hố thu gom bao bì thuốc BVTV, khu vực pha chế thuốc và nhà sơ chế đóng gói. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin vùng sản xuất": "<Diện tích, sơ đồ lô thửa, danh sách hộ tham gia >",
  "Kết quả phân tích môi trường": "<Phiếu phân tích mẫu đất, mẫu nước tưới và mẫu nư>",
  "Danh mục vật tư đầu vào": "<Danh sách phân bón, thuốc BVTV, giống cây trồng >",
  "Cơ sở hạ tầng hiện có": "<Hiện trạng kho chứa vật tư, hố thu gom bao bì th>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Đánh giá mối nguy vùng trồng và điều kiện cơ sở hạ tầng
  - Khảo sát lịch sử sử dụng đất và các nguồn gây ô nhiễm xung quanh (khu công nghiệp, bãi rác, nước thải chăn nuôi) để lập Báo cáo đánh giá mối nguy.
  - Bố trí tách biệt kho phân bón, kho thuốc BVTV (có khóa, thông gió, chống tràn), nhà vệ sinh và điểm thu gom vỏ bao bì thuốc BVTV đã qua sử dụng.

### Bước 2: Lấy mẫu kiểm nghiệm đất, nước và xây dựng quy trình kỹ thuật
  - Gửi mẫu đất trồng và nguồn nước tưới đến phòng thí nghiệm đạt chuẩn để kiểm tra các chỉ tiêu kim loại nặng (As, Cd, Pb, Hg) và E.coli theo ngưỡng cho phép.
  - Soạn thảo Quy trình canh tác chuẩn (SOP) phù hợp từng giai đoạn sinh trưởng và hướng dẫn sử dụng thuốc BVTV theo nguyên tắc 4 đúng.

### Bước 3: Thiết lập hệ thống nhật ký đồng ruộng và mã lô sản xuất
  - Cấp mã số lô/thửa cho từng khu vực hoặc từng hộ thành viên để đảm bảo khả năng truy xuất nguồn gốc ngược.
  - Hướng dẫn nông dân ghi chép hàng ngày vào Nhật ký sản xuất: ngày làm đất, gieo trồng, bón phân (loại, liều lượng), phun thuốc (hoạt chất, thời gian cách ly PHI), thu hoạch.

### Bước 4: Xây dựng hệ thống quản lý chất lượng nội bộ (QMS) nếu chứng nhận nhóm
  - Thành lập Ban kiểm tra nội bộ (ICS), ban hành quy chế hoạt động tổ hợp tác/HTX và thực hiện đánh giá nội bộ 100% số hộ trước khi mời tổ chức chứng nhận.
  - Lưu giữ hồ sơ đào tạo tập huấn an toàn lao động, sơ cấp cứu và hướng dẫn xử lý khi có sự cố ngộ độc hoặc dư lượng vượt ngưỡng.

### Bước 5: Chuẩn bị đánh giá chứng nhận và khắc phục điểm không phù hợp
  - Nộp hồ sơ đăng ký tới Tổ chức chứng nhận VietGAP được Bộ NN&PTNT chỉ định và phối hợp tiếp đoàn đánh giá thực địa, lấy mẫu sản phẩm kiểm tra dư lượng.
  - Thực hiện hành động khắc phục (CAPA) đối với các lỗi được chỉ ra trong thời hạn quy định để được cấp Giấy chứng nhận VietGAP (hiệu lực tối đa 3 năm).

## 6. Công thức, Định mức & Quy tắc kiểm soát

- TCVN 11892-1:2017 gồm 63 tiêu chí đánh giá (mức A - bắt buộc đạt 100%, mức B - phải đạt tối thiểu 90%). Chỉ cần trượt 1 tiêu chí mức A sẽ không được cấp chứng nhận.
- Thời gian cách ly (PHI - Pre-Harvest Interval): Khoảng thời gian tối thiểu từ lần phun thuốc BVTV cuối cùng đến ngày thu hoạch phải bằng hoặc lớn hơn khuyến cáo trên nhãn thuốc.
- Tỷ lệ đánh giá mẫu hộ trong chứng nhận nhóm (Option 2): Thường lấy căn bậc hai của tổng số hộ (sqrt(N)) do tổ chức chứng nhận thực hiện, nhưng đánh giá nội bộ ICS phải phủ 100% hộ.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Ghi nhật ký đồng ruộng đối phó kiểu hồi ký (cuối tháng mới viết dồn một lượt), nét chữ và ngày tháng không khớp với hóa đơn mua vật tư hoặc chu kỳ sinh trưởng cây.
- [!] Sử dụng thuốc BVTV ngoài danh mục được phép sử dụng tại Việt Nam hoặc thuốc không rõ nguồn gốc, không tuân thủ thời gian cách ly.
- [!] Vỏ chai, bao bì thuốc BVTV sau khi dùng bị vứt bừa bãi ra kênh mương thay vì bỏ vào bể thu gom chuyên dụng có nắp đậy.

### Checklist đầu ra bắt buộc
- [ ] Báo cáo đánh giá mối nguy an toàn thực phẩm vùng trồng (đất, nước, môi trường)
- [ ] Bộ mẫu Nhật ký đồng ruộng, Sổ theo dõi vật tư và Hồ sơ đánh giá nội bộ ICS
- [ ] Bảng tự kiểm tra 63 tiêu chí theo TCVN 11892-1:2017 (phân loại mức A và mức B)
- [ ] Sơ đồ quy hoạch kho vật tư, khu sơ chế và kế hoạch khắc phục điểm chưa đạt

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/agr-vietgap-crop-certification.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\agr-vietgap-crop-certification` (Windows) hoặc `~/.gemini/config/plugins/agr-vietgap-crop-certification` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/agr-vietgap-crop-certification/` vào `.agents/skills/agr-vietgap-crop-certification` hoặc `.claude/skills/agr-vietgap-crop-certification`.

### Cấu trúc tệp trong Repository
```text
agr-vietgap-crop-certification/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/agr-vietgap-crop-certification/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
