---
name: ai-proposal-writer
description: "Write persuasive B2B client proposals with scope, deliverables, timeline, ROI, and pricing tiers. Soạn đề xuất giải pháp và hồ sơ chào thầu dịch vụ B2B thuyết phục khách hàng."
metadata:
  title: "AI Proposal Writer"
  group: "Global Bilingual"
  target_users: "Agencies, B2B Sales, Freelancers / Agency, Kinh doanh B2B"
  menu_categories: ["Business", "Documents", "Writing"]
  version: "1.0.0"
---

# AI Proposal Writer

Craft high-converting B2B client proposals and statements of work structured around the client's business problem, clear scope boundaries, measurable ROI, milestone acceptance criteria, and Good-Better-Best 3-tier pricing.
Soạn thảo hồ sơ đề xuất giải pháp (Proposal) và phạm vi công việc B2B có tính thuyết phục cao, lấy bài toán của khách hàng làm trung tâm, phân định rõ phạm vi, ROI kỳ vọng, tiêu chí nghiệm thu theo mốc và bảng giá 3 gói (Cơ bản - Tiêu chuẩn - Cao cấp).

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

Activate this skill when the user asks to:
- Draft a B2B service proposal, RFP response, consulting pitch, or agency retainer offer.
- Turn rough discovery call notes into a structured, client-ready commercial proposal.
- Define strict Scope & Exclusions to prevent scope creep while keeping the tone collaborative.
- Structure 3-tier pricing (Good-Better-Best) and milestone payment schedules.
- Upgrade an existing weak proposal that reads like a generic company brochure.

Kích hoạt kỹ năng này khi người dùng muốn:
- Soạn hồ sơ đề xuất giải pháp B2B, hồ sơ chào thầu (RFP), tư vấn hoặc gói dịch vụ định kỳ (retainer).
- Chuyển ghi chú cuộc họp khảo sát nhu cầu (discovery call) thành bản đề xuất thương mại hoàn chỉnh gửi khách hàng.
- Xác định rõ Phạm vi công việc & Các hạng mục loại trừ (Scope & Exclusions) nhằm tránh phát sinh ngoài hợp đồng nhưng vẫn giữ giọng văn chuyên nghiệp.
- Thiết kế bảng giá 3 lựa chọn (Good-Better-Best) và tiến độ thanh toán gắn với nghiệm thu từng giai đoạn.
- Nâng cấp bản đề xuất cũ còn chung chung, thiên về giới thiệu bản thân sang cấu trúc chốt sale hiệu quả.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather or infer the following inputs:
- **Client & Decision Maker (Khách hàng & Người ra quyết định)**: Company name, industry, and key stakeholder role (default: `[Client Name]`, B2B decision maker).
- **Client Pain & Desired Outcome (Vấn đề & Mục tiêu kỳ vọng)**: Core bottleneck, urgency, and target business metric (e.g., lead conversion, cost reduction, launch date).
- **Proposed Solution & Deliverables (Giải pháp & Sản phẩm bàn giao)**: Services, software, or consulting outputs (default: phased delivery over 4-8 weeks).
- **Budget / Pricing Anchor (Ngân sách & Mức giá tham chiếu)**: Target fee, currency (USD/VND), and payment terms (default: placeholder `[Price]` tiers with clear anchor ratios, e.g., 1x / 1.6x / 2.4x).
- **Timeline & Dependencies (Tiến độ & Điều kiện phối hợp)**: Start date, duration, and client-side responsibilities (assets, access, feedback SLA).

If details are partial, draft a complete proposal using clean `[Placeholder]` tags for missing specifics and list them in a short "Before Sending" note.

### Persuasion & Anti-Creep Rules (Nguyên tắc thuyết phục & Chống phát sinh)
- **Mirror Client Language**: Reuse the exact terminology, KPIs, and pain phrases from the client's brief or discovery call.
- **Anchor on Value Before Price**: Present the ROI and cost of inaction before showing investment tiers.
- **Bound Every Deliverable**: Attach counts, formats, and revision caps to every line item so neither side faces ambiguity.
- **Make Next Steps Frictionless**: End with a single clear kickoff action (e.g., "Reply 'Approved - Tier 2' to receive the agreement and kickoff link").

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Client-Problem-First Framing (Đặt vấn đề của khách hàng lên đầu)**:
   - Open with an Executive Summary that mirrors the client's exact pain points, business impact of inaction, and desired future state - never start with "About Us".
   - Quantify the cost of status quo whenever data is available.

2. **Solution Architecture & ROI Case (Giải pháp & Lập luận ROI)**:
   - Connect each proposed workstream directly to a client KPI or operational outcome.
   - Quantify directional ROI or payback logic (time saved, revenue unlocked, risk avoided).

3. **Scope & Exclusions Boundary (Phân định Phạm vi & Hạng mục loại trừ)**:
   - List concrete **In-Scope Deliverables** with measurable quantities (e.g., "3 landing page templates", "2 revision rounds").
   - Explicitly list **Out-of-Scope / Exclusions** and change-request handling so expectations are airtight.

4. **Milestone Schedule & Acceptance Criteria (Lộ trình mốc bàn giao & Tiêu chí nghiệm thu)**:
   - Break execution into numbered phases with Duration, Key Deliverables, Client Dependencies, and Objective Acceptance Criteria.
   - Define a clear client review SLA (e.g., 3 business days) to prevent timeline drift.

5. **Good-Better-Best 3-Tier Pricing & Terms (Bảng giá 3 gói & Điều khoản thương mại)**:
   - Present 3 clear options:
     - **Good (Foundation / Cơ bản)**: Solves the core problem cleanly.
     - **Better (Recommended / Tiêu chuẩn - Khuyên dùng)**: Core + optimization/training/priority support (anchor target).
     - **Best (Comprehensive / Toàn diện)**: End-to-end acceleration + ongoing retainer/SLA.
   - Include payment schedule (e.g., 40% kickoff / 30% mid-milestone / 30% final sign-off), validity window (e.g., 14 or 30 days), and next steps.
   - State currency, tax exclusivity (e.g., "Prices exclude 8%/10% VAT"), and late-payment terms clearly.

### Vietnamese B2B Proposal Tone Notes (Lưu ý văn phong B2B tiếng Việt)
- Use respectful, consultative phrasing ("Quý Công ty", "Đội ngũ triển khai", "Nghiệm thu theo mốc").
- Clarify VAT invoicing and contract milestones upfront so procurement and finance teams can approve quickly.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the proposal in ready-to-send sections:
1. **Cover & Executive Summary (Trang bìa & Tóm tắt điều hành)**: Client problem, business stakes, and proposed transformation.
2. **Proposed Solution & Expected ROI (Giải pháp đề xuất & Giá trị hoàn vốn)**: Workstreams mapped to business outcomes.
3. **Scope of Work & Exclusions (Phạm vi công việc & Giới hạn loại trừ)**: Explicit In-Scope table + Out-of-Scope bullet list.
4. **Timeline, Milestones & Acceptance Criteria (Tiến độ, Mốc bàn giao & Nghiệm thu)**: Phase table + client responsibilities.
5. **Investment Options - 3-Tier Pricing (Phương án đầu tư - 3 gói dịch vụ)**: Comparison table (Good / Better / Best) + payment terms.
6. **Next Steps & Sign-Off Block (Bước tiếp theo & Xác nhận)**: Proposal validity, kickoff trigger, and signature lines.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Confirm all quality gates before finalizing:
- [ ] Opens with the client's problem and goals before introducing the vendor's solution.
- [ ] Every deliverable has concrete quantities, revision limits, or acceptance criteria.
- [ ] Explicit Out-of-Scope / Exclusions section is included to prevent scope creep.
- [ ] Pricing uses a 3-tier Good-Better-Best structure with a clearly marked recommended option.
- [ ] Payment schedule, client dependencies, and proposal expiration date are stated.
- [ ] Tone is consultative, confident, and free of unverified guarantees.
- [ ] Bilingual structure and tone align with [references/templates.md](./references/templates.md).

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
