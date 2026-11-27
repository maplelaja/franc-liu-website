# vietnamlawyer.ai 越南语版重构与持续优化执行参照

日期：2026年11月26日（Asia/Saigon）

状态：第一阶段已获用户审核认可，2026-11-26正式发布并通过线上验收。页面实现已同步GitHub，本文是后续优化的已发布基线；发布前预览证据保留。

## 1. 受众、定位与阶段

主要受众：越南律所合伙人、管理者和律师团队。辅助受众为企业法务等需要AI法律工作流程的客户。

核心主张：提供律所运营AI Agent方向与AI部署服务，帮助律所提高向客户交付法律服务的效率。部署服务包括流程评估、方案设计、配置和培训；具体范围、能力、合同主体和费用另行书面约定。

最新补充依据：2026年11月26日，用户确认Ops已经在越南本土律所实施，并确认可提供流程定制、知名LLM接入和本地部署。此为所有者确认的实施与服务能力，未公开客户名称、未登录Ops独立审计，不能扩写为多家外部客户成功交付。

当前事实：ops.vietnamlawyer.ai已在越南本土律所实施，初步内部使用和继续验证。验证完成后作为展示品向其他律所推广。部署服务包括按律所及其客户要求定制流程、接入知名模型，以及Ops本地部署；配置、基础设施、实际接入模型、费用和支持范围按项目确定。这不等于已经开放Ops软件注册、试用或购买。

本地部署范围：Ops应用本地部署与LLM推理本地化分别说明。如果选择外部模型API，仍须确认该模型的数据流、保留与供应商条款；不把Ops本地部署写成所有模型均离线、零留存或绝不出境。暂不列举未经逐一确认的具体模型、版本或安全认证。

当前法律服务流程：律师与客户沟通 → 律师初步分析 → 事项录入内部Agent系统 → 律师与LLM协作 → 律师复核并形成最终方案。

后续规划：客户直接在网站提问，问题自动接入系统，再由律师与LLM协作完成；当前未实现直接问题接入。

## 2. 正式入口与验收证据

- [正式首页](https://vietnamlawyer.ai/vi)
- [正式联系路径](https://vietnamlawyer.ai/vi/lien-he#deployment)
- [律所AI部署服务](https://vietnamlawyer.ai/vi/trien-khai-ai-cong-ty-luat)
- [正式发布及验收记录](../phase-one-production-2026-11-26.json)
- [GitHub实现提交](https://github.com/maplelaja/franc-liu-website/commit/bb5bb140612c1507bd06e77e8702757a74f8b440)
- [发布前预览验收](../phase-one-validation-2026-11-26.json)

2026-11-26（Asia/Saigon）：用户审核认可并明确授权后，英语版和越南语版已正式发布。Sites第8版，发布源码提交`bb5bb140612c1507bd06e77e8702757a74f8b440`，部署`appgdep_6b0721b0e7b88191a60d84385337bb8d`成功。正式域名34页均返回200，标题和摘要各34个且唯一，语言、canonical、内链及锚点检查通过；12个重点页面×4种宽度共48组布局、手机自动可访问性及脚本检查通过。英越桌面各6个导航逐项点击、双向语言切换、手机联系入口、菜单键盘操作、首页主按钮至对应联系锚点、三类邮件收件人／主题／正文以及无JavaScript读取检查通过。未真实发送邮件。

## 3. 导航与联系路径

| 导航文字 | 路径 |
| --- | --- |
| AI cho công ty luật | /vi/legal-fde |
| Triển khai AI | /vi/trien-khai-ai-cong-ty-luat |
| Dữ liệu | /vi/quan-tri-du-lieu-ai |
| Đào tạo | /vi/dao-tao-ai |
| Giới thiệu | /vi/gioi-thieu-franc-liu |
| Liên hệ | /vi/lien-he |

首页主按钮：**Trao đổi nhu cầu triển khai** → /vi/lien-he#deployment

首页次按钮：**Tìm hiểu dịch vụ triển khai** → /vi/trien-khai-ai-cong-ty-luat

联系页分流（均发送给Franc.f.LIU@Gmail.com，由用户在邮件应用中检查后发送；网站没有自动提交表单或自动发送邮件）：

### Triển khai AI cho công ty luật

锚点：#deployment

Trao đổi về quy trình theo khách hàng, LLM muốn kết nối và nhu cầu triển khai tại chỗ. Ops đã triển khai tại công ty luật ở Việt Nam; quyền truy cập cho đơn vị khác được xác nhận riêng.

按钮：Gửi email về triển khai AI

预填邮件主题：Triển khai AI cho công ty luật Việt Nam

预填内容：

```text
Công ty luật và vai trò:
Quy trình và yêu cầu của khách hàng:
Người sử dụng và công cụ hiện có:
LLM ưu tiên và nhu cầu triển khai tại chỗ:
Yêu cầu kiểm soát dữ liệu:
Kết quả mong muốn:

Không đính kèm hồ sơ khách hàng hoặc tài liệu mật.
```

### Quy trình AI cho pháp chế doanh nghiệp

锚点：#inhouse

Trao đổi về quy trình pháp lý nội bộ, trách nhiệm phê duyệt và yêu cầu kiểm soát dữ liệu của doanh nghiệp.

按钮：Gửi email về quy trình pháp chế

预填邮件主题：Quy trình AI cho pháp chế doanh nghiệp

预填内容：

```text
Doanh nghiệp và vai trò:
Quy trình và người sử dụng:
Yêu cầu dữ liệu:
Kết quả và thời gian dự kiến:

Chỉ gửi mô tả khái quát; không đính kèm tài liệu mật.
```

### Nhu cầu tư vấn pháp lý

锚点：#legal

Bắt đầu bằng trao đổi với luật sư. Luật sư phân tích ban đầu trước khi đưa công việc vào hệ thống AI nội bộ.

按钮：Gửi email về nhu cầu pháp lý

预填邮件主题：Nhu cầu tư vấn pháp lý tại Việt Nam

预填内容：

```text
Tổ chức và vai trò:
Vấn đề và hệ thống pháp luật liên quan:
Mục tiêu và thời hạn:

Chỉ gửi mô tả khái quát; chưa gửi tài liệu mật.
```

## 4. 首页正式文案基线

此处来自本轮实现的内容配置，作为后续优化对照。改文案时同时检查按钮落点、元数据、联系页和专业边界。

### 首屏

VIETNAMLAWYER.AI · DÀNH CHO CÔNG TY LUẬT VIỆT NAM

**AI Agent cho vận hành công ty luật. Triển khai theo nhu cầu của bạn.**

Ops đã được triển khai tại công ty luật ở Việt Nam. Chúng tôi cung cấp dịch vụ triển khai theo nhu cầu: tùy chỉnh quy trình theo công ty luật và khách hàng của họ, kết nối các mô hình LLM phổ biến, hoặc triển khai tại chỗ trên hạ tầng của công ty luật.

阶段／受众说明：Đã triển khai tại Việt Nam, đang sử dụng và kiểm chứng nội bộ. Dịch vụ triển khai được thiết kế theo từng công ty luật; việc giới thiệu hệ thống cho các công ty luật khác sẽ được thực hiện sau kiểm chứng.

### 协作流程

**Từ nhu cầu đến phương án được rà soát.**

- **Luật sư tiếp nhận**：Trao đổi với khách hàng về vấn đề, mục tiêu và thời hạn.
- **Phân tích ban đầu**：Luật sư xác định phạm vi và đưa công việc vào hệ thống nội bộ.
- **Phối hợp với AI**：Luật sư làm việc cùng LLM để xây dựng phương án.
- **Rà soát và phê duyệt**：Luật sư chịu trách nhiệm về đánh giá chuyên môn và phương án cuối cùng.

Đang vận hành và kiểm chứng nội bộ · Chưa mở đăng ký sử dụng Ops.

### 服务入口

**Bắt đầu từ một quy trình của công ty luật.**

#### Quy trình theo nhu cầu khách hàng

Tùy chỉnh cách tiếp nhận, xử lý và bàn giao công việc theo công ty luật, từng nhóm khách hàng và các bước luật sư cần phê duyệt.

Tìm hiểu tùy chỉnh quy trình → /vi/trien-khai-ai-cong-ty-luat#section-1

#### Lựa chọn mô hình & triển khai

Kết nối các mô hình LLM của nhà cung cấp lớn hoặc triển khai Ops tại chỗ trên hạ tầng công ty luật, theo phương án được thống nhất.

Tìm hiểu phương án triển khai → /vi/trien-khai-ai-cong-ty-luat#section-2

#### Đào tạo & đưa vào sử dụng

Hỗ trợ đội ngũ làm việc cùng AI, kiểm tra đầu ra và đánh giá kết quả trước khi mở rộng.

Tìm hiểu đào tạo đội ngũ → /vi/dao-tao-ai

### Bớt việc lặp lại. Thêm thời gian cho chuyên môn.

Bắt đầu bằng việc tìm hiểu nơi thông tin bị phân tán, công việc bị bàn giao nhiều lần hoặc tiến độ khó theo dõi. Xác định kết quả cần đạt và đo lường trước khi mở rộng. Luật sư giữ quyền đánh giá và phê duyệt phương án.

Tìm hiểu mô hình Ops → /vi/legal-fde

### Dịch vụ triển khai, với phạm vi rõ ràng.

Từ kinh nghiệm triển khai tại công ty luật ở Việt Nam, chúng tôi thiết kế giải pháp theo quy mô đội ngũ, yêu cầu của khách hàng và chính sách dữ liệu. Có thể tùy chỉnh quy trình, kết nối LLM phổ biến và triển khai Ops tại chỗ. Phạm vi, cấu hình, chi phí và hỗ trợ được thống nhất theo dự án; Ops hiện đang được sử dụng và kiểm chứng nội bộ.

Trao đổi nhu cầu triển khai → /vi/lien-he#deployment

### Chủ động xác định cách sử dụng dữ liệu.

Lựa chọn phương án triển khai phù hợp, bao gồm Ops tại chỗ, và thống nhất quyền truy cập, nơi xử lý, nhà cung cấp, thời hạn lưu giữ, xuất và xóa. Nếu dùng LLM qua API, luồng dữ liệu tới nhà cung cấp được xác định riêng trong phương án triển khai.

Dữ liệu & quyền kiểm soát → /vi/quan-tri-du-lieu-ai

### Kết nối chuyên môn pháp lý với kinh nghiệm vận hành.

Franc Liu là Luật sư thành viên cao cấp và Đồng Luật sư điều hành, chủ yếu làm việc tại Hà Nội. Kinh nghiệm công nghệ, tài chính và quản lý hỗ trợ việc thiết kế quy trình thực tế. Tư vấn pháp luật Việt Nam do luật sư Việt Nam đủ điều kiện thực hiện qua tổ chức nghề nghiệp phù hợp.

Giới thiệu Franc Liu → /vi/gioi-thieu-franc-liu

### 最后行动入口

**Công ty luật của bạn muốn cải thiện quy trình nào?**

Chia sẻ nhu cầu vận hành, người sử dụng và yêu cầu dữ liệu để bắt đầu trao đổi về triển khai.

Trao đổi nhu cầu triển khai → /vi/lien-he#deployment

### 页脚定位

AI Agent hỗ trợ vận hành và dịch vụ triển khai AI cho công ty luật Việt Nam: đánh giá quy trình, cấu hình, đào tạo và thống nhất quyền kiểm soát dữ liệu.

### 越南语YouTube栏目

**Theo dõi luật sư làm việc cùng Ops.**

Kênh YouTube tiếng Việt sắp ra mắt sẽ giới thiệu cách luật sư tại công ty luật ở Việt Nam sử dụng AI Agent trong công việc: tăng hiệu quả và từng bước nâng cao chất lượng dịch vụ thông qua rà soát, điều chỉnh và cải tiến quy trình.

- Từ trao đổi với khách hàng đến kế hoạch xử lý
- Tùy chỉnh quy trình theo công ty luật và khách hàng
- Phối hợp với LLM và lựa chọn triển khai
- Rà soát, sửa lỗi và cải thiện chất lượng qua từng bước

Video sử dụng dữ liệu mô phỏng hoặc được phép công bố. Kết quả được trình bày cùng phạm vi và bằng chứng.

当前展示：Kênh YouTube tiếng Việt · Sắp ra mắt

频道链接：待所有者提供并确认；当前不显示可点击的频道按钮，也不猜测频道handle。

网站按语言分别连接频道，英语首页连接英语频道，越南语首页连接越南语频道。未来URL确认后配置频道地址，显示对应语言的YouTube入口；暂不嵌入视频播放器、追踪脚本或VideoObject。

## 5. 本轮服务页与联系页内容

### /vi/legal-fde

标题：AI Agent vận hành và dịch vụ triển khai cho công ty luật.

Ops đã được triển khai tại công ty luật ở Việt Nam. Chúng tôi cung cấp giải pháp theo yêu cầu công ty luật: tùy chỉnh quy trình theo khách hàng, kết nối LLM phổ biến và triển khai tại chỗ, với cấu hình và đào tạo theo phạm vi thống nhất.

#### Đã triển khai tại công ty luật ở Việt Nam

Ops đã được đưa vào thực tế tại công ty luật ở Việt Nam và đang được sử dụng, kiểm chứng nội bộ. Kinh nghiệm này là cơ sở để thiết kế dịch vụ triển khai cho các công ty luật khác; việc giới thiệu hệ thống sẽ theo sau kiểm chứng.

#### Quy trình theo công ty luật và khách hàng

Tùy chỉnh quy trình theo yêu cầu của công ty luật và khách hàng của họ: tiếp nhận, phân công, xử lý, rà soát và bàn giao. Thống nhất trách nhiệm phê duyệt và tiêu chí đánh giá theo từng loại công việc.

#### LLM và triển khai tại chỗ

Có thể kết nối các mô hình LLM của nhà cung cấp lớn và triển khai Ops tại chỗ trên hạ tầng của công ty luật. Lựa chọn mô hình, cấu hình, yêu cầu hạ tầng và luồng dữ liệu qua API được thống nhất trong phương án triển khai.

#### Luật sư phối hợp với AI

Hiện nay, luật sư trao đổi với khách hàng và phân tích ban đầu, sau đó đưa công việc vào hệ thống nội bộ. Luật sư phối hợp với LLM để xây dựng phương án và chịu trách nhiệm rà soát, phê duyệt chuyên môn.

#### Trạng thái Ops hiện nay

Ops hiện chỉ được sử dụng và kiểm chứng nội bộ. Sau khi hoàn tất kiểm chứng, hệ thống sẽ được giới thiệu cho các công ty luật quan tâm. Chưa mở đăng ký sử dụng hoặc dùng thử công khai; chức năng và quyền truy cập cụ thể cần được xác nhận riêng.

#### Dịch vụ triển khai theo nhu cầu

Có thể bắt đầu trao đổi về đánh giá quy trình, thiết kế phương án triển khai, cấu hình và đào tạo đội ngũ. Phạm vi, tiến độ, phí dịch vụ và bên cung cấp được thống nhất bằng văn bản. Việc cung cấp dịch vụ triển khai không đồng nghĩa với quyền sử dụng Ops đã được mở.

#### Quyền kiểm soát dữ liệu

Triển khai Ops tại chỗ là một lựa chọn cung cấp theo dự án. Thống nhất quyền truy cập, nơi xử lý, lưu giữ, xuất và xóa. Việc triển khai Ops tại chỗ không tự động đồng nghĩa với mọi LLM đều chạy ngoại tuyến; nếu sử dụng API, phải thống nhất dữ liệu gửi tới nhà cung cấp. Đây không phải cam kết rằng mọi chức năng đã sẵn có.

### /vi/trien-khai-ai-cong-ty-luat

标题：Dịch vụ triển khai AI cho công ty luật Việt Nam.

Từ Ops đã triển khai tại công ty luật ở Việt Nam, chúng tôi cung cấp quy trình tùy chỉnh, kết nối các mô hình LLM phổ biến, lựa chọn triển khai tại chỗ và đào tạo theo nhu cầu công ty luật.

#### Tùy chỉnh quy trình theo khách hàng

- Thiết kế quy trình theo yêu cầu công ty luật và từng nhóm khách hàng
- Xác định bước tiếp nhận, phân công, phối hợp với AI, rà soát và bàn giao
- Thống nhất người phê duyệt, dữ liệu và tiêu chí đánh giá

#### Kết nối LLM và triển khai tại chỗ

Có thể kết nối mô hình LLM của các nhà cung cấp lớn, hoặc triển khai Ops tại chỗ (on-premises) trên hạ tầng của công ty luật. Cấu hình, lựa chọn mô hình, điều kiện hạ tầng và chi phí được xác định theo dự án. Ops tại chỗ không mặc nhiên đồng nghĩa với mọi LLM đều chạy ngoại tuyến; việc dùng API và luồng dữ liệu tới nhà cung cấp phải được thống nhất riêng.

#### Đào tạo và đưa vào sử dụng

Hướng dẫn đội ngũ sử dụng quy trình đã thống nhất, kiểm tra kết quả và xử lý ngoại lệ. Đánh giá trước khi quyết định mở rộng; hỗ trợ vận hành tiếp theo cần phạm vi riêng.

#### Phạm vi, phí và điều kiện triển khai

Thống nhất bằng văn bản về đầu ra, trách nhiệm, tiến độ, phí triển khai, chi phí bên thứ ba và hỗ trợ sau triển khai. Dịch vụ pháp lý và dịch vụ triển khai được phân định theo đúng tổ chức và hợp đồng.

#### Dịch vụ triển khai và hệ thống Ops

Có thể trao đổi nhu cầu triển khai ngay ở giai đoạn đánh giá. Ops hiện chỉ được sử dụng và kiểm chứng nội bộ, sau đó mới giới thiệu cho công ty luật khác. Quyền truy cập hoặc sử dụng Ops cần xác nhận riêng; chưa có đăng ký hay dùng thử công khai.

### /vi/lien-he

标题：Trao đổi về triển khai AI và kiểm soát dữ liệu.

Chọn trao đổi về triển khai AI cho công ty luật, quy trình pháp chế doanh nghiệp hoặc nhu cầu tư vấn pháp lý. Trước tiên chỉ chia sẻ mô tả khái quát.

#### Chuẩn bị cho cuộc trao đổi triển khai

- Công ty luật, vai trò và đầu mối phụ trách
- Quy trình muốn cải thiện và yêu cầu của khách hàng
- Công cụ hiện có, mô hình LLM ưu tiên và nhu cầu triển khai tại chỗ
- Yêu cầu dữ liệu, kết quả mong muốn và thời gian dự kiến

#### Phạm vi được thống nhất trước

Trao đổi về đánh giá, thiết kế phương án, cấu hình và đào tạo. Phí dịch vụ, chi phí bên thứ ba, trách nhiệm và hỗ trợ tiếp theo cần được thống nhất bằng văn bản. Ops hiện chỉ sử dụng và kiểm chứng nội bộ; quyền truy cập được xác nhận riêng.

#### Khách hàng chủ động kiểm soát dữ liệu

Thống nhất phạm vi dữ liệu, nơi xử lý, quyền truy cập, lưu giữ, xuất và xóa trước khi triển khai. Các phương án triển khai riêng phải được đánh giá, không phải cam kết rằng mọi chức năng đã sẵn có.

#### Trước khi gửi tài liệu

Không gửi hồ sơ khách hàng, tài liệu mật hoặc dữ liệu cá nhân nhạy cảm trước khi thống nhất hợp đồng và cách tiếp nhận. Việc gửi email không tự động tạo quan hệ luật sư–khách hàng hoặc hợp đồng triển khai.

#### Nếu bạn cần tư vấn pháp lý

Luật sư trao đổi và phân tích ban đầu trước khi đưa công việc vào hệ thống nội bộ, sau đó phối hợp với LLM và rà soát phương án cuối cùng. Khách hàng trực tiếp đặt câu hỏi trên website và tự động chuyển vào hệ thống là kế hoạch cho giai đoạn sau.

## 6. SEO与现有内容处理

首页搜索标题：AI vận hành & triển khai cho công ty luật | Franc Liu

首页摘要：Ops đã triển khai tại công ty luật Việt Nam. Tùy chỉnh quy trình theo khách hàng, kết nối LLM phổ biến và triển khai tại chỗ theo nhu cầu công ty luật.

- 首页、联系页和主要运营入口同步新标题、摘要、社交信息与语言版本分享图片。
- 既有页面网址保留；新增服务页承接新导航，未增加整站跳转。
- 英越首页、联系页和运营入口受众不同，继续不互标为等价译本。
- 既有实际等价内容保留原有语言关系；没有对应译本的新页面不虚构对应页。
- sitemap保留原30页并增加4页，共34页；只更新本轮实际变更页面日期。
- 律师资质、执业范围、USC经历、律所协作和授权照片保留，不新增未核实背书。
- 越南语律所转介及中国签证资料继续作为辅助资源。

## 7. 本轮验证与限制

- 网站构建与TypeScript检查通过。
- 14项页面及路由回归通过，包含两类首页、联系分流、邮件主题编码、阶段边界及新页面。
- 34页SEO／内链／锚点检查通过；标题和摘要分别唯一。
- 12个重点页面×1440／768／390／320宽度，共48组布局检查通过。
- 12页在手机宽度的axe自动检查未发现违规；手机导航键盘开启、Escape关闭和焦点返回通过。
- 两种语言首页的主要按钮到对应联系锚点、三类预填邮件、无JavaScript读取及菜单检查通过。
- 桌面和手机截图已人工查看；照片加载后再保存审核截图。
- 本次未登录Ops系统检查功能，未实现客户问题自动接入，未执行真实邮件发送。
- 自动检查不等于完整无障碍认证，也不证明排名、询盘或成本节省。
- 正式站已发布并复验；GitHub已同步发布源码。上述构建、类型与14项回归为发布前检查，正式浏览器及34页复验见第2节。

## 8. 后续优化执行顺序

### 第一阶段发布与项目接洽

- [x] 用户审核认可首屏、品牌名称、服务描述、部署范围与联系措辞。
- [ ] 每个具体委托／部署项目开始前确认合同主体、支持方式和费用；页面保留按项目约定的表述。
- [x] 已落实本轮审核补充并更新页面与本文；后续改动重新验收受影响范围。
- [x] 获得发布指示，已同步托管源码、保存Sites第8版并发布，正式域名复验通过；GitHub已同步实现。

### 第二阶段：以验证资料支持对外展示

- [ ] 确认Ops可公开演示的功能及内部验收标准。
- [ ] 用模拟或已授权资料制作真实流程演示，核对权限与审批步骤。
- [ ] 形成可公开的成果样例、处理时长、返工与律师复核记录。
- [ ] 验证完成后再开放预约演示入口，另行确定试点或实施条件。
- [ ] 按实际功能完善数据处理、模型服务、保留、导出、删除及退出安排。

### 第三阶段：客户网站提问接入

- [ ] 明确接收问题、冲突审查、接洽、正式委托和交付的状态。
- [ ] 问题进入受控队列；确认适当权限和资料范围后由律师处理。
- [ ] 区分内部草稿与正式意见；设置律师批准及异常处理。
- [ ] 验证流程后再将“未来规划”改为当前可用能力。

### 越南语优化优先项

- 保持“Triển khai AI”在首屏和导航中清晰可见。
- 收集律所对部署、既有工具、数据边界和培训的真实需求。
- 以真实演示支持功能描述，避免把意向功能写成现有能力。
- 分别评估律所部署咨询、企业法务需求和法律咨询的质量。

## 9. 本轮参考来源

以下是调研时读取的官方来源，仅用于模式比较，不作为本项目功能、认证或效果的证据。

- [Clio：律所运营AI](https://www.clio.com/features/legal-ai-software)
- [Harvey：律师与Agent协作](https://www.harvey.ai/platform/agents)
- [Legora：客户协作与流程交付的发布公告](https://legora.com/newsroom/portal-announcement)
- [Lawhive：律所运营路径](https://partners.lawhive.com)
- [Lawhive：法律服务客户路径](https://lawhive.co.uk/)
- [Norm Law：企业法律服务](https://www.normlaw.com/)
- [Garfield：清晰范围与步骤定价](https://www.garfield.law/pricing-chart)
- [Noxtua：数据与保留说明](https://www.noxtua.com/faq)

## 10. 双语YouTube后续执行方案

栏目目标：讲述越南本土律所的律师如何在真实工作中使用Ops，大幅提高效率，并通过复核、纠错和流程迭代逐步提高服务质量。当前为后续内容计划，不宣称已有频道、已发布视频或已取得某个改善比例。

| 视频方向 | 英语版侧重 | 越南语版侧重 | 演示与证据 |
| --- | --- | --- | --- |
| 从需求到交付 | 欧美企业客户能获得什么、律师如何负责 | 律师如何接收需求、分工和审核 | 同一事项完整流程、批准节点 |
| 按客户要求定制流程 | 不同企业客户的交付要求 | 律所如何配置客户和事项流程 | 经授权或模拟的两类流程对比 |
| 模型及部署选择 | 模型使用和资料处理透明 | 知名LLM接入、Ops本地部署及条件 | 实际配置与数据流，区分API和本地推理 |
| 效率与质量持续改善 | 周转时间、清晰沟通、律师复核 | 工时、返工、交接与团队采用 | 同范围前后对比，包含律师复核耗时和样本限制 |

- [ ] 分别确定英语、越南语频道URL、名称及授权使用的标志。
- [ ] 确定出镜律师、录屏范围、演示事项和客户资料授权；无授权使用模拟资料。
- [ ] 记录原流程、AI辅助流程、律师复核及返工时间，不用模型生成速度代替完整服务效率。
- [ ] 质量以核验、遗漏、纠错和客户可理解的交付等明确维度呈现；不用“零错误”或无证据的“质量保证”。
- [ ] 视频发布后补充真实标题、发布日期、语言、字幕、摘要和出处。
- [ ] 把相应语言频道与视频链接加入对应页面，再复核移动端、外链与元数据。

## 11. 维护规则

后续工作先读AGENTS.md、POSITIONING.md和SEO.md。更新本文时记录变更、证据、测试和发布状态；用户确认方向、页面实现、正式发布、搜索效果分别记录。部署服务能力与Ops可用范围分开维护。本地部署、流程定制和知名LLM接入已获所有者确认，可作为方案选项介绍；不要扩写为所有模型均本地运行、零留存、不训练、绝不出境或未确认的安全认证。后续优化保留本文的最新方案和双语频道执行清单。

## 12. 2026-11-27仓库维护与同步

本执行参照随完整源码同步到[GitHub](https://github.com/maplelaja/franc-liu-website)与[Gitee](https://gitee.com/SynergyConsulting/AI_lawfirm_website)。[历史验收材料](../workspace-history/README.md)已纳入仓库，当前上线与同步证据见[SEO记录](../../SEO.md)。本次整理不改变已审核文案、Ops开放范围或生产版本；YouTube频道地址仍待确认。
