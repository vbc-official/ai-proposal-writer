# AI Proposal Writer

> **EN:** Write persuasive B2B client proposals with scope, deliverables, timeline, ROI, and pricing tiers | **VI:** Soạn đề xuất giải pháp và hồ sơ chào thầu dịch vụ B2B thuyết phục khách hàng
> **Target Users / Đối tượng:** Agencies, B2B Sales, Freelancers / Agency, Kinh doanh B2B | **Group:** Global Bilingual | **Categories:** `Business, Documents, Writing`

Write persuasive B2B client proposals with scope, deliverables, timeline, ROI, and pricing tiers. Soạn đề xuất giải pháp và hồ sơ chào thầu dịch vụ B2B thuyết phục khách hàng.

---

## When to Use / Khi nào sử dụng

- Draft a B2B service proposal, RFP response, consulting pitch, or agency retainer offer.
- Turn rough discovery call notes into a structured, client-ready commercial proposal.
- Define strict Scope & Exclusions to prevent scope creep while keeping the tone collaborative.
- Structure 3-tier pricing (Good-Better-Best) and milestone payment schedules.
- Upgrade an existing weak proposal that reads like a generic company brochure.

## Workflow / Quy trình thực hiện

1. Vietnamese B2B Proposal Tone Notes (Lưu ý văn phong B2B tiếng Việt)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-proposal-writer/SKILL.md](./skills/ai-proposal-writer/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-proposal-writer/references/templates.md](./skills/ai-proposal-writer/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-proposal-writer.git
```

### Antigravity (Plugin)
Copy `ai-proposal-writer/` into your plugins directory / Chép thư mục `ai-proposal-writer/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-proposal-writer\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-proposal-writer/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-proposal-writer/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-proposal-writer/SKILL.md` and bilingual templates in `skills/ai-proposal-writer/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Draft a B2B service proposal, RFP response, consulting pitch, or agency retainer offer"*
- *"Turn rough discovery call notes into a structured, client-ready commercial proposal"*
- *"Define strict Scope & Exclusions to prevent scope creep while keeping the tone collaborative"*

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng). |

Mẫu HTML/CSS in A4 chuẩn được đính kèm tại `templates/mau-van-ban-a4-nd30.html`.

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
