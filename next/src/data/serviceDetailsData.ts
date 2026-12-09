import { ServiceDetailData } from '../types';

export const SERVICE_DETAILS_DATA: Record<string, ServiceDetailData> = {
  // =========================================================================
  // A. HẬU KỲ ẢNH BẤT ĐỘNG SẢN (srv-photo-retouch)
  // =========================================================================
  'hau-ky-anh-chuyen-sau': {
    id: 'srv-photo-retouch',
    slug: 'hau-ky-anh-chuyen-sau',
    name: 'Hậu kỳ ảnh bất động sản chuyên sâu',
    category: 'photo_retouch',
    tagline: 'Cân bằng dải sáng động HDR, căn chỉnh phương vị quang học và giữ màu trung thực theo chuẩn Bắc Âu.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    benefits: [
      'Khôi phục chi tiết quang cảnh ngoài cửa sổ mà không làm tối hoặc biến dạng không gian nội thất.',
      'Căn chỉnh quang học thẳng đứng 2 điểm tụ chuẩn kiến trúc, loại bỏ hiện tượng đổ tường/méo góc rộng.',
      'Đồng bộ nhiệt độ màu và ánh sáng tự nhiên xuyên suốt toàn bộ bộ ảnh cho một bất động sản.',
      'Tối ưu kích thước tệp và không gian màu sRGB D65 chuẩn niêm yết Funda (Hà Lan), Immoweb (Bỉ), Idealista (Tây Ban Nha).',
    ],
    suitableFor: [
      'Nhiếp ảnh gia bất động sản chuyên nghiệp cần giải phóng thời gian hậu kỳ.',
      'Công ty môi giới có đội ngũ chụp ảnh nội bộ cần chuẩn hóa chất lượng niêm yết.',
      'Đơn vị quản lý căn hộ dịch vụ cao cấp và khách sạn boutique.',
    ],
    inputsRequired: [
      'Ảnh gốc chụp phơi sáng đơn hoặc bộ ảnh phơi sáng (Bracketed RAW / JPG 3-5 stops).',
      'Yêu cầu đặc biệt về phong cách màu sắc (hoặc bộ ảnh mẫu tham chiếu nếu có).',
      'Danh sách các góc cần ưu tiên xử lý đặc biệt (nếu có).',
    ],
    deliverablesReceived: [
      'Bộ ảnh thành phẩm độ phân giải cao định dạng JPG chuẩn sRGB D65 cho web & AdobeRGB cho in ấn.',
      'Phân định rõ: Số file nguồn tải lên khác với số ảnh thành phẩm (Ví dụ: 60 file phơi sáng nguồn sẽ được hòa trộn thành 20 ảnh thành phẩm hoàn chỉnh).',
      '2 vòng chỉnh sửa vi chỉnh màu sắc và dải sáng theo phản hồi.',
    ],
    comparisonType: 'slider',
    beforeImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=70&sat=-40&brightness=-20',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    beforeLabel: 'Ảnh gốc chưa xử lý (RAW bracketed)',
    afterLabel: 'Thành phẩm sau xử lý HDR & Căn thẳng 90°',
    specNote: 'Cùng một góc nhìn quang học • Cân bằng sáng dải động HDR • Chuẩn màu Funda (NL)',
    scopeIncluded: [
      'Hòa trộn đa phơi sáng (Manual exposure blending HDR).',
      'Căn chỉnh trục thẳng đứng 90° và phương vị 2 điểm tụ.',
      'Cân bằng nhiệt độ màu tự nhiên (khử ám vàng đèn sợi đốt, ám xanh kính cửa).',
      'Xử lý độ trong và độ tương phản của ô cửa sổ nhìn ra cảnh quan ngoài trời.',
      'Xuất bản tệp đúng quy chuẩn kỹ thuật của các cổng niêm yết mục tiêu.',
    ],
    scopeExcluded: [
      'Xóa bỏ vật thể cồng kềnh, đồ đạc lớn hoặc xe cộ (thuộc gói tùy chọn bổ sung).',
      'Thay đổi thời điểm chụp ban ngày thành hoàng hôn/chiều tối (thuộc gói tùy chọn bổ sung).',
      'Tẩy xóa các khuyết điểm kết cấu kiến trúc (như nứt tường nghiêm trọng) nhằm mục đích gây hiểu lầm cho người mua.',
      'Chụp ảnh trực tiếp tại hiện trường hoặc điều phối thợ ảnh.',
    ],
    addons: [
      {
        id: 'addon-declutter',
        name: 'Xóa vật thể gây phân tâm (Item Removal / Declutter)',
        desc: 'Loại bỏ dây điện rườm rà, thùng rác, đồ cá nhân nhỏ hoặc vật dụng bừa bộn trên sàn/mặt bàn.',
        scopeNote: 'Tối đa 3 vật thể nhỏ/vừa trên mỗi ảnh thành phẩm.',
        pricingNote: 'Tính phí theo từng ảnh có yêu cầu xóa đồ.',
      },
      {
        id: 'addon-sky-replace',
        name: 'Thay bầu trời tự nhiên (Sky Replacement)',
        desc: 'Thay thế bầu trời u ám nhiều mây mùa đông bằng bầu trời quang đãng, xanh trong tự nhiên chuẩn Bắc Âu.',
        scopeNote: 'Đồng bộ hướng sáng và màu phản xạ trên toàn bộ ngoại thất công trình.',
        pricingNote: 'Tùy chọn bổ sung theo từng ảnh ngoại thất.',
      },
      {
        id: 'addon-dusk-convert',
        name: 'Chuyển ngày thành chiều tối (Day to Dusk / Virtual Twilight)',
        desc: 'Biến ảnh chụp ban ngày thành khung cảnh hoàng hôn ấm cúng, bật sáng hệ thống đèn nội và ngoại thất.',
        scopeNote: 'Mô phỏng ánh sáng ấm hoàng hôn với nguồn sáng nhân tạo trung thực.',
        pricingNote: 'Báo giá riêng theo độ phức tạp của mặt tiền.',
      },
    ],
    pricingRules: {
      pricingMethod: 'Tính phí dựa trên số lượng ảnh THÀNH PHẨM bàn giao, không tính theo số lượng tệp phơi sáng nguồn tải lên.',
      turnaroundTime: '24–48 giờ làm việc kể từ thời điểm nhận đủ tệp nguồn hợp lệ và xác nhận phạm vi.',
      kickoffConditions: 'Tiến độ được kích hoạt ngay khi khách hàng tải lên đủ tệp ảnh RAW/JPG chất lượng cao và ghi chú phong cách.',
      unitClarification: 'Quy đổi tệp nguồn: Bộ phơi sáng 3 khung hình (Bracket 3 exposures) = 1 ảnh thành phẩm.',
      slaNote: 'Đối với đối tác SLA khối lượng hàng tuần, thời gian bàn giao được bảo đảm cố định trong vòng 24 giờ.',
    },
    reviewWorkflow: [
      {
        stepNumber: '01',
        title: 'Tiếp nhận & Rà soát tệp nguồn',
        desc: 'Điều phối viên kiểm tra độ phân giải, kiểm tra cặp phơi sáng và phân bổ kỹ thuật viên chuyên trách.',
        deliverableAtStep: 'Xác nhận danh sách ảnh thành phẩm cần sản xuất.',
      },
      {
        stepNumber: '02',
        title: 'Gia công hậu kỳ & Soát lỗi nội bộ QA',
        desc: 'Kỹ thuật viên hòa trộn phơi sáng, cân màu và chuyên viên QA độc lập kiểm tra trục thẳng đứng và màu sắc.',
        deliverableAtStep: 'Bản xem trước độ phân giải kiểm duyệt trên nền xám 18% gray.',
      },
      {
        stepNumber: '03',
        title: 'Khách hàng duyệt & Tải tệp gốc',
        desc: 'Khách hàng xem duyệt trực tuyến, yêu cầu vi chỉnh (tối đa 2 vòng) và tải về tệp gốc chất lượng cao nhất.',
        deliverableAtStep: 'Bộ tệp JPG Web & Print hoàn thiện.',
      },
    ],
    faqs: [
      {
        question: 'Tại sao số lượng tệp tôi gửi nhiều hơn số ảnh ghi trên đơn hàng?',
        answer: 'Để đạt chất lượng HDR tốt nhất, mỗi bức ảnh thành phẩm thường được ghép từ 3 đến 5 tệp phơi sáng (Bracketed RAW/JPG) chụp ở các mức sáng khác nhau. Chi phí và hóa đơn chỉ tính theo số lượng ảnh thành phẩm thực tế bạn nhận được.',
      },
      {
        question: 'Dịch vụ có hỗ trợ giữ đúng phong cách màu sắc riêng của studio tôi không?',
        answer: 'Có. Quý đối tác có thể gửi kèm 2-3 bức ảnh phong cách mẫu hoặc hồ sơ màu tham chiếu. Đội ngũ LS Media sẽ lập hồ sơ hồ sơ phong cách (Style Guide) riêng để áp dụng đồng nhất cho mọi đơn hàng tiếp theo của bạn.',
      },
      {
        question: 'Nếu tôi cần điều chỉnh độ sáng sau khi nhận bản duyệt thì quy trình như thế nào?',
        answer: 'Mỗi đơn hàng đều đi kèm 2 vòng chỉnh sửa chi tiết. Bạn chỉ cần để lại ghi chú trực tiếp trên bản duyệt trực tuyến; điều phối viên sẽ phản hồi bản sửa đổi trong vòng 12–24 giờ làm việc.',
      },
    ],
    relatedServiceIds: ['srv-virtual-staging', 'srv-floorplans'],
  },

  // =========================================================================
  // B. PHỐI CẢNH 3D / ARTIST IMPRESSION (srv-3d-artist)
  // =========================================================================
  'phoi-canh-3d-artist-impression': {
    id: 'srv-3d-artist',
    slug: 'phoi-canh-3d-artist-impression',
    name: 'Phối cảnh 3D & Artist Impression',
    category: '3d_artist',
    tagline: 'Hiện thực hóa bản vẽ thiết kế kiến trúc thành các góc nhìn 3D sống động với ánh sáng và chất liệu chân thực.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    benefits: [
      'Hỗ trợ bán hàng tiền khởi công (Presale marketing) hiệu quả cho các dự án phát triển bất động sản.',
      'Thể hiện chính xác tỷ lệ không gian, vật liệu kiến trúc (gạch nung, đá tự nhiên, kính hộp, lam gỗ).',
      'Tái tạo bối cảnh ánh sáng theo mùa và địa phương: ánh sáng Bắc Âu dịu nhẹ hoặc nắng ấm Địa Trung Hải.',
      'Xuất bản tệp độ phân giải siêu cao (4K - 8K) phục vụ in ấn pano tấm lớn, brochure và màn hình LED.',
    ],
    suitableFor: [
      'Chủ đầu tư và đơn vị phát triển dự án nhà ở thương mại, khu đô thị, biệt thự cao cấp.',
      'Văn phòng kiến trúc sư cần hình ảnh trình diễn phương án thiết kế cho hội đồng thẩm định hoặc khách hàng.',
      'Agency truyền thông bất động sản triển khai chiến dịch mở bán.',
    ],
    inputsRequired: [
      'Hồ sơ bản vẽ kỹ thuật: Mặt bằng 2D, mặt đứng, mặt cắt (CAD / DWG / PDF / Revit).',
      'Bảng chỉ định vật liệu hoàn thiện (Moodboard chất liệu, mã gạch, màu sơn, gỗ).',
      'Định hướng góc nhìn mong muốn (Góc toàn cảnh mắt người, góc flycam trên cao, phối cảnh nội thất).',
      'Tài liệu quy hoạch cảnh quan xung quanh (ảnh thực địa hoặc bản đồ vị trí nếu có).',
    ],
    deliverablesReceived: [
      'Số lượng góc nhìn 3D kết xuất độ phân giải cao theo hợp đồng (chuẩn 4K/8K TIFF & JPG).',
      'Phân tách rõ ràng giữa: Phối cảnh ngoại thất đơn lẻ, Phối cảnh nội thất, và Phối cảnh quy hoạch tổng thể nhiều căn.',
      'Bộ tệp ảnh tối ưu hóa riêng cho website và brochure in ấn.',
    ],
    comparisonType: 'side_by_side',
    cadImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    renderImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    beforeLabel: 'Hồ sơ bản vẽ CAD / Thiết kế 2D ban đầu',
    afterLabel: 'Phối cảnh 3D Artist Impression hoàn thiện',
    specNote: 'Đối chiếu cạnh nhau giữa hồ sơ thiết kế 2D và phối cảnh 3D hoàn chỉnh • Không ép làm thanh kéo trượt',
    scopeIncluded: [
      'Dựng hình khối mô hình 3D chính xác theo bản vẽ CAD được cung cấp.',
      'Áp chất liệu vật liệu (Texturing & Shading) bám sát bảng chỉ định.',
      'Thiết lập ánh sáng môi trường (Lighting & Atmosphere) chân thực.',
      'Bố trí cảnh quan cây xanh, xe cộ, nhân vật phụ trợ theo tỷ lệ thực tế.',
      'Kết xuất hậu kỳ hoàn thiện (Post-production color grading).',
    ],
    scopeExcluded: [
      'Thay đổi phương án kiến trúc sau khi các mốc duyệt khối và vật liệu đã được ký duyệt bằng văn bản.',
      'Thiết kế kiến trúc mới hoặc thay thế vai trò kiến trúc sư chủ trì dự án.',
      'Khảo sát đo đạc thực địa hoặc chịu trách nhiệm về tính khả thi kết cấu của công trình.',
    ],
    addons: [
      {
        id: 'addon-3d-drone-composite',
        name: 'Ghép phối cảnh 3D vào ảnh chụp Flycam thực tế',
        desc: 'Lồng ghép mô hình 3D công trình vào bức ảnh chụp từ trên không của khu đất hiện hữu.',
        scopeNote: 'Yêu cầu ảnh chụp flycam có góc máy và thông số tiêu cự xác định.',
        pricingNote: 'Báo giá theo từng góc phối ghép.',
      },
      {
        id: 'addon-3d-seasons',
        name: 'Biến thể ánh sáng Ngày / Hoàng hôn / Đêm',
        desc: 'Tạo thêm phiên bản ánh sáng hoàng hôn hoặc ban đêm rực rỡ đèn chiếu sáng từ cùng một góc máy 3D đã dựng.',
        scopeNote: 'Tiết kiệm chi phí dựng hình, chỉ tính phí kết xuất và thiết lập ánh sáng.',
        pricingNote: 'Đơn giá ưu đãi theo góc máy bổ sung.',
      },
      {
        id: 'addon-3d-vr-pano',
        name: 'Hình ảnh toàn cảnh 360 Panorama',
        desc: 'Kết xuất khung nhìn 360 độ cho phép tương tác quay nhìn toàn cảnh không gian nội thất.',
        scopeNote: 'Định dạng tương thích kính thực tế ảo và nền tảng tour ảo 360.',
        pricingNote: 'Báo giá theo số lượng điểm nhìn (Node).',
      },
    ],
    pricingRules: {
      pricingMethod: 'Báo giá theo số lượng góc nhìn (per view), phân loại theo: Ngoại thất, Nội thất, hoặc Quy hoạch tổng thể nhiều căn.',
      turnaroundTime: '5–10 ngày làm việc tùy thuộc vào quy mô dự án và tiến độ phản hồi giữa các mốc duyệt.',
      kickoffConditions: 'Bắt đầu tính tiến độ khi nhận đủ hồ sơ bản vẽ CAD/PDF chuẩn và bảng thông số vật liệu được ký xác nhận.',
      unitClarification: 'Mỗi góc nhìn là một khung hình kết xuất độc lập. Thay đổi phương án thiết kế sau khi đã chốt khung hình sẽ tính vào phạm vi phát sinh.',
      slaNote: 'LS Media cung cấp thỏa thuận giữ tài nguyên render riêng cho các dự án cần tiến độ gấp.',
    },
    reviewWorkflow: [
      {
        stepNumber: 'Mốc 01',
        title: 'Xác nhận hồ sơ & Duyệt góc nhìn / Khối 3D thô (Clay Render)',
        desc: 'Kiểm tra tỷ lệ hình học và chốt vị trí camera, độ cao và tiêu cự ống kính mong muốn.',
        deliverableAtStep: 'Ảnh render khối xám (Clay Render) không vật liệu.',
      },
      {
        stepNumber: 'Mốc 02',
        title: 'Duyệt vật liệu, màu sắc & Ánh sáng (Preview Render)',
        desc: 'Áp chất liệu hoàn thiện, ánh sáng ban ngày/hoàng hôn và kiểm tra độ phản xạ vật liệu.',
        deliverableAtStep: 'Bản xem trước độ phân giải trung bình đầy đủ màu sắc.',
      },
      {
        stepNumber: 'Mốc 03',
        title: 'Kết xuất hoàn thiện & Hậu kỳ chi tiết (Final 4K/8K)',
        desc: 'Render ở độ phân giải cao nhất, xử lý màu sắc và bổ sung cảnh quan phụ trợ.',
        deliverableAtStep: 'Tệp bàn giao hoàn chỉnh kèm 2 vòng vi chỉnh hoàn thiện.',
      },
    ],
    faqs: [
      {
        question: 'Nếu tôi muốn thay đổi thiết kế ban công hoặc màu sơn sau khi đã duyệt Mốc 02 thì sao?',
        answer: 'Các mốc duyệt được thiết kế để bảo đảm chất lượng và tiến độ. Việc thay đổi thiết kế kiến trúc sau khi đã ký duyệt giai đoạn trước được coi là yêu cầu điều chỉnh phạm vi (Change Request) và sẽ được báo giá bổ sung theo khối lượng dựng lại mô hình.',
      },
      {
        question: 'LS Media có chịu trách nhiệm về kích thước thi công thực tế không?',
        answer: 'Không. Phối cảnh 3D là tài liệu truyền thông thương mại và minh họa thị giác dựa trên hồ sơ khách hàng cung cấp. Chúng tôi không cung cấp dịch vụ thiết kế kiến trúc kỹ thuật hoặc bảo đảm kích thước đo đạc thay cho hồ sơ xin phép xây dựng.',
      },
      {
        question: 'Dự án khu đô thị gồm 50 căn biệt thự thì tính giá như thế nào?',
        answer: 'Đối với dự án nhiều căn, chúng tôi phân loại thành góc quy hoạch tổng thể (Bird-eye masterplan) và các góc cận cảnh đại diện cho từng mẫu căn điển hình. Bạn không cần chi trả tiền dựng hình lặp lại cho các căn giống nhau.',
      },
    ],
    relatedServiceIds: ['srv-floorplans', 'srv-virtual-staging'],
  },

  // =========================================================================
  // C. DÀN DỰNG NỘI THẤT ẢO (srv-virtual-staging)
  // =========================================================================
  'dan-dung-noi-that-ao': {
    id: 'srv-virtual-staging',
    slug: 'dan-dung-noi-that-ao',
    name: 'Dàn dựng nội thất ảo (Virtual Staging)',
    category: 'virtual_staging',
    tagline: 'Bố trí nội thất 3D phong cách Bắc Âu chuẩn tỷ lệ vào phòng trống hiện trạng, khơi gợi cảm xúc sống động.',
    heroImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
    benefits: [
      'Tiết kiệm đến 90% chi phí so với thuê và vận chuyển nội thất thật để quay chụp tại hiện trường.',
      'Giúp khách mua bất động sản trên Funda/Immoweb dễ dàng hình dung kích thước và công năng thực tế của từng phòng.',
      'Đảm bảo nội thất nhất quán giữa các góc nhìn khác nhau trong cùng một không gian.',
      'Tuyển tập đồ nội thất phong cách Scandic, Japandi và Warm Contemporary phù hợp thị hiếu châu Âu.',
    ],
    suitableFor: [
      'Công ty môi giới bất động sản đang bán nhà mới xây hoặc căn hộ trống cần tăng lượt tương tác.',
      'Chủ nhà cần tối ưu hình ảnh đăng tin bán hoặc cho thuê dài hạn.',
      'Đơn vị phát triển dự án nhà mẫu cần tài liệu minh họa không gian sống.',
    ],
    inputsRequired: [
      'Ảnh chụp chất lượng cao của phòng trống hiện trạng (ưu tiên góc chụp ngang mắt người hoặc góc rộng nhẹ).',
      'Mục đích sử dụng của từng phòng (Ví dụ: Phòng ngủ chính, Phòng làm việc tại nhà, Phòng trẻ em).',
      'Phong cách nội thất lựa chọn theo catalog mẫu của LS Media.',
      'Ghi chú giữ nguyên hiện trạng (vị trí ổ cắm, cửa sổ, vết sàn gỗ tự nhiên).',
    ],
    deliverablesReceived: [
      'Ảnh thành phẩm có gắn nhãn minh bạch "Dàn dựng nội thất ảo" theo quy chuẩn tiếp thị trung thực.',
      'Bộ ảnh so sánh Trước / Sau (Before / After) để người mua đối chiếu.',
      'Tệp độ phân giải cao phục vụ niêm yết web và in ấn tài liệu mở bán.',
    ],
    comparisonType: 'slider',
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=75',
    afterImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85',
    beforeLabel: 'Hiện trạng phòng trống',
    afterLabel: 'Sau dàn dựng nội thất ảo (Scandic)',
    specNote: 'Cùng một góc máy • Tỷ lệ đồ nội thất 1:1 theo mặt bằng thực tế • Nhất quán phong cách',
    scopeIncluded: [
      'Phân tích phối cảnh 3D không gian phòng từ ảnh chụp 2D.',
      'Bố trí mô hình nội thất chuẩn tỷ lệ theo phong cách khách hàng chọn.',
      'Mô phỏng hướng ánh sáng, bóng đổ và độ phản xạ thực tế từ các ô cửa sổ.',
      'Gắn nhãn nhận diện phương án minh họa theo quy chuẩn Funda / Immoweb.',
      '2 vòng chỉnh sửa điều chỉnh vị trí hoặc màu sắc chi tiết nội thất.',
    ],
    scopeExcluded: [
      'Xóa bỏ nội thất cũ đang có sẵn trong phòng (thuộc gói kết hợp Xóa đồ + Dàn dựng mới).',
      'Thay đổi kết cấu tường, màu sơn hoặc vật liệu sàn (thuộc dịch vụ Mô phỏng cải tạo).',
      'Tẩy xóa các khuyết điểm kết cấu thực tế (như tường ẩm mốc, sàn nứt) để che giấu người mua.',
    ],
    addons: [
      {
        id: 'addon-remove-old-furn',
        name: 'Xóa nội thất cũ trước khi dàn dựng mới',
        desc: 'Xóa toàn bộ đồ đạc cũ, đồ cá nhân của chủ cũ để đưa phòng về trạng thái trống trước khi đưa nội thất mới vào.',
        scopeNote: 'Xử lý hoàn trả sàn và tường phía sau đồ đạc cũ.',
        pricingNote: 'Tính phí kết hợp theo từng phòng cần dọn đồ.',
      },
      {
        id: 'addon-multi-angle-room',
        name: 'Đồng bộ góc thứ hai trong cùng phòng',
        desc: 'Dàn dựng góc nhìn thứ hai cho cùng một căn phòng với các món đồ nội thất giữ nguyên vị trí tuyệt đối.',
        scopeNote: 'Bảo đảm tính trung thực tuyệt đối giữa các góc nhìn.',
        pricingNote: 'Đơn giá ưu đãi cho góc máy thứ hai cùng phòng.',
      },
    ],
    pricingRules: {
      pricingMethod: 'Tính phí theo số lượng ảnh phòng hoàn thiện (per image / per room).',
      turnaroundTime: '24–48 giờ làm việc cho các gói từ 1 đến 5 phòng.',
      kickoffConditions: 'Bắt đầu tiến độ khi nhận đủ ảnh chụp hiện trạng rõ nét và chốt phong cách nội thất.',
      unitClarification: 'Mỗi góc ảnh phòng hoàn thiện được tính là một đơn vị sản phẩm.',
      slaNote: 'Ưu đãi đơn giá cố định cho môi giới đăng ký gói khối lượng hàng tháng.',
    },
    reviewWorkflow: [
      {
        stepNumber: '01',
        title: 'Tiếp nhận ảnh & Xác nhận phong cách',
        desc: 'Kiểm tra độ nét của ảnh hiện trạng, xác nhận chức năng phòng (phòng khách/ngủ) và phong cách mẫu.',
        deliverableAtStep: 'Xác nhận danh mục mẫu nội thất sẽ áp dụng.',
      },
      {
        stepNumber: '02',
        title: 'Dàn dựng mô hình & Cân chỉnh ánh sáng',
        desc: 'Chuyên viên đưa đồ nội thất vào khung cảnh, tính toán đổ bóng tự nhiên theo nguồn sáng cửa sổ.',
        deliverableAtStep: 'Bản xem trước hoàn chỉnh kèm nhãn Dàn dựng ảo.',
      },
      {
        stepNumber: '03',
        title: 'Nghiệm thu & Bàn giao tệp gốc',
        desc: 'Khách hàng duyệt hoặc yêu cầu đổi món đồ nhỏ; tải về tệp độ phân giải cao kèm ảnh đối chiếu Trước/Sau.',
        deliverableAtStep: 'Tệp thành phẩm JPG phân giải cao.',
      },
    ],
    faqs: [
      {
        question: 'Nội thất trong ảnh ảo có bị sai lệch tỷ lệ so với phòng thật không?',
        answer: 'Chúng tôi sử dụng kỹ thuật dựng phối cảnh 3D ngược từ ảnh chụp dựa trên chiều cao trần nhà hoặc khung cửa tiêu chuẩn. Đồ nội thất được đặt theo kích thước mét thực tế để tránh trường hợp người mua đến xem nhà thấy phòng nhỏ hơn ảnh.',
      },
      {
        question: 'Tại sao lại bắt buộc phải có nhãn "Dàn dựng ảo" trên ảnh?',
        answer: 'Đây là quy chuẩn đạo đức nghề nghiệp và quy định bắt buộc của các cổng thông tin bất động sản lớn tại châu Âu (như Funda ở Hà Lan). Việc minh bạch giúp tăng uy tín của đơn vị môi giới và tránh khiếu nại từ khách hàng.',
      },
      {
        question: 'Tôi có thể yêu cầu đặt chính xác mã ghế sofa của hãng tôi bán vào phòng không?',
        answer: 'Được. Nếu bạn có ảnh hoặc mô hình 3D của sản phẩm nội thất cụ thể, chúng tôi có thể đưa chính xác món đồ đó vào không gian theo yêu cầu.',
      },
    ],
    relatedServiceIds: ['srv-renovation', 'srv-photo-retouch'],
  },

  // =========================================================================
  // D. MÔ PHỎNG CẢI TẠO (srv-renovation)
  // =========================================================================
  'mo-phong-cai-tao': {
    id: 'srv-renovation',
    slug: 'mo-phong-cai-tao',
    name: 'Mô phỏng cải tạo bất động sản',
    category: 'renovation_simulation',
    tagline: 'Minh họa tiềm năng nâng cấp vật liệu, mặt tiền hoặc bố cục không gian cũ kỹ theo phương án được chỉ định.',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
    benefits: [
      'Giúp người mua nhìn thấy tiềm năng giá trị của những căn nhà cũ cần sửa chữa tại Amsterdam hoặc Brussels.',
      'Trực quan hóa các phương án: thay sàn gỗ mới, sơn lại tường, làm mới tủ bếp hoặc tân trang mặt tiền.',
      'Tách biệt rõ ràng với dàn dựng nội thất thông thường vì có can thiệp vào vật liệu và kiến trúc bề mặt.',
      'Gắn nhãn minh bạch "Phương án minh họa cải tạo" để đảm bảo tính pháp lý và trung thực.',
    ],
    suitableFor: [
      'Công ty môi giới bán các bất động sản cũ (fixer-upper) cần thúc đẩy quyết định của nhà đầu tư.',
      'Đơn vị thi công cải tạo và trang trí nội thất cần bản vẽ minh họa trước khi chốt hợp đồng với chủ nhà.',
      'Nhà đầu tư bất động sản lướt sóng hoặc cho thuê căn hộ.',
    ],
    inputsRequired: [
      'Ảnh chụp hiện trạng khu vực cần cải tạo (mặt tiền, phòng khách, bếp hoặc phòng tắm).',
      'Phương án cải tạo cụ thể (Ví dụ: Thay sàn gạch cũ thành sàn gỗ sồi xương cá; đổi tủ bếp trắng sang đen mờ).',
      'Mẫu vật liệu hoặc ảnh phong cách tham chiếu mong muốn.',
    ],
    deliverablesReceived: [
      'Ảnh thành phẩm có gắn nhãn bắt buộc "Phương án minh họa cải tạo".',
      'Cặp ảnh Before / After đối chiếu chuẩn xác từng góc nhìn.',
      'Bộ tệp độ phân giải cao phục vụ thuyết trình hoặc đăng tải niêm yết.',
    ],
    comparisonType: 'slider',
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=75',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    beforeLabel: 'Hiện trạng trước khi cải tạo',
    afterLabel: 'Phương án minh họa sau cải tạo',
    specNote: 'Gắn nhãn bắt buộc "Phương án minh họa cải tạo" • Dựa trên chỉ định vật liệu thực tế',
    scopeIncluded: [
      'Thay thế kết cấu bề mặt: sàn nhà, màu sơn tường, giấy dán tường, gạch ốp lát.',
      'Thay thế hệ thống tủ bếp, thiết bị vệ sinh hoặc cửa sổ theo phương án chỉ định.',
      'Tân trang ngoại thất: làm mới màu vôi tường, sơn khung cửa sổ, bố trí lại lối vào.',
      'Gắn nhãn minh bạch chuẩn pháp lý.',
    ],
    scopeExcluded: [
      'Đập phá tường chịu lực mà không có hồ sơ xác nhận an toàn kết cấu từ kỹ sư xây dựng.',
      'Thay thế hồ sơ thiết kế thi công xây dựng hoặc bảo đảm dự toán chi phí vật tư ngoài thực tế.',
      'Trình bày phương án cải tạo như một căn nhà đã hoàn thiện ngoài đời thực.',
    ],
    addons: [
      {
        id: 'addon-reno-2-options',
        name: 'Minh họa 2 phương án vật liệu khác nhau',
        desc: 'Cung cấp 2 lựa chọn vật liệu hoàn thiện (Ví dụ: Phương án A dùng gạch bông vintage vs Phương án B dùng sàn xi măng mài).',
        scopeNote: 'Dễ dàng thăm dò sở thích của khách mua tiềm năng.',
        pricingNote: 'Đơn giá ưu đãi cho phương án thứ hai.',
      },
      {
        id: 'addon-reno-exterior-yard',
        name: 'Mô phỏng cải tạo sân vườn / Ban công',
        desc: 'Làm mới cảnh quan sân sau: lát sàn gỗ ngoài trời, trồng thảm cỏ và bổ sung bàn ghế thư giãn.',
        scopeNote: 'Áp dụng cho các không gian ngoài trời.',
        pricingNote: 'Báo giá theo diện tích cảnh quan.',
      },
    ],
    pricingRules: {
      pricingMethod: 'Báo giá cụ thể theo độ phức tạp của từng công trình (Yêu cầu gửi ảnh khảo sát để báo giá chính xác).',
      turnaroundTime: '2–4 ngày làm việc tùy thuộc vào khối lượng thay đổi vật liệu và kiến trúc.',
      kickoffConditions: 'Bắt đầu tính tiến độ khi khách hàng xác nhận danh mục vật liệu và chi tiết thay đổi.',
      unitClarification: 'Không áp dụng đơn giá cào bằng; mỗi không gian có mức độ can thiệp vật liệu khác nhau.',
      slaNote: 'Báo giá chi tiết trong vòng 24 giờ sau khi nhận ảnh hiện trạng.',
    },
    reviewWorkflow: [
      {
        stepNumber: '01',
        title: 'Khảo sát ảnh hiện trạng & Tiếp nhận danh mục cải tạo',
        desc: 'Phân tích kết cấu căn phòng, rà soát tính logic của các yêu cầu thay đổi vật liệu.',
        deliverableAtStep: 'Bản xác nhận phạm vi thay đổi vật liệu.',
      },
      {
        stepNumber: '02',
        title: 'Dựng phương án vật liệu mới & Cân chỉnh ánh sáng',
        desc: 'Thay thế sàn, tường, tủ theo chỉ định, bảo đảm nguồn sáng tự nhiên vẫn giữ đúng phương vị thật.',
        deliverableAtStep: 'Bản xem trước có nhãn Phương án minh họa cải tạo.',
      },
      {
        stepNumber: '03',
        title: 'Nghiệm thu & Bàn giao tệp hoàn chỉnh',
        desc: 'Khách hàng kiểm tra vật liệu, tinh chỉnh chi tiết và nhận tệp chất lượng cao.',
        deliverableAtStep: 'Bộ ảnh Before/After hoàn thiện.',
      },
    ],
    faqs: [
      {
        question: 'Dịch vụ này khác gì so với Dàn dựng nội thất ảo thông thường?',
        answer: 'Dàn dựng ảo chỉ đặt thêm bàn ghế, rèm cửa vào phòng trống mà không thay đổi sàn, tường hay tủ bếp cố định. Mô phỏng cải tạo can thiệp vào vật liệu kiến trúc bề mặt (đổi gạch, thay bếp, sơn lại tường, làm mới mặt tiền).',
      },
      {
        question: 'Liệu người mua nhà có thể kiện vì nhà thực tế không giống ảnh mô phỏng không?',
        answer: 'Chính vì vậy mọi bức ảnh thuộc dịch vụ này của LS Media đều được gắn nhãn minh bạch "Phương án minh họa cải tạo" (Artist Impression of Potential Renovation). Đồng thời phải luôn đi kèm ảnh hiện trạng đối chiếu.',
      },
      {
        question: 'Tôi có thể yêu cầu đập thông 2 phòng ngủ thành 1 phòng lớn được không?',
        answer: 'Được, với điều kiện bức tường ngăn đó không phải tường chịu lực theo sơ đồ bạn cung cấp. Chúng tôi luôn khuyến cáo khách hàng ghi rõ đây là ý tưởng phương án tham khảo.',
      },
    ],
    relatedServiceIds: ['srv-virtual-staging', 'srv-floorplans'],
  },

  // =========================================================================
  // E. MẶT BẰNG 2D / 3D (srv-floorplans)
  // =========================================================================
  'mat-bang-2d-3d': {
    id: 'srv-floorplans',
    slug: 'mat-bang-2d-3d',
    name: 'Mặt bằng 2D & 3D tiêu chuẩn',
    category: 'floorplans',
    tagline: 'Vẽ lại sơ đồ mặt bằng trực quan, có kích thước diện tích rõ ràng phục vụ niêm yết Funda, Immoweb và in ấn.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    benefits: [
      'Trình bày sơ đồ bố cục phòng mạch lạc, dễ hiểu ngay cả với người mua không chuyên về kỹ thuật.',
      'Chuẩn hóa đơn vị đo mét vuông (m²) và kích thước dài x rộng của từng phòng.',
      'Tùy chọn phong cách hiển thị: Bản vẽ 2D kỹ thuật tối giản hoặc Bản vẽ 3D phối cảnh có vật liệu và đổ bóng.',
      'Hỗ trợ xuất tệp đa ngôn ngữ nhãn phòng (Hà Lan, Pháp, Tây Ban Nha, Anh).',
    ],
    suitableFor: [
      'Công ty môi giới cần hoàn thiện hồ sơ niêm yết bắt buộc trên cổng thông tin Funda hoặc Immoweb.',
      'Chủ đầu tư in ấn brochure sơ đồ phân lô, sơ đồ căn hộ điển hình.',
      'Đơn vị quản lý tòa nhà thương mại và văn phòng cho thuê.',
    ],
    inputsRequired: [
      'Bản vẽ kiến trúc kỹ thuật có sẵn (CAD, PDF) HOẶC bản vẽ phác thảo tay có ghi rõ kích thước tường và tên phòng.',
      'Tổng số tầng cần vẽ và hướng chỉ la bàn (Bắc - Nam).',
      'Định dạng mong muốn: Mặt bằng 2D (đen trắng / màu) hay Mặt bằng 3D phối cảnh.',
      'Ngôn ngữ mong muốn cho nhãn phòng (Tiếng Hà Lan / Tiếng Pháp / Tiếng Tây Ban Nha / Tiếng Anh).',
    ],
    deliverablesReceived: [
      'Bản vẽ mặt bằng hoàn chỉnh định dạng Vector PDF (sắc nét khi in ấn) và PNG nền trong suốt cho website.',
      'Bảng tổng hợp diện tích từng phòng và tổng diện tích sử dụng ước tính.',
      'Tệp xuất bản đúng kích thước hiển thị chuẩn của Funda, Immoweb, Idealista.',
    ],
    comparisonType: 'side_by_side',
    cadImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    renderImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
    beforeLabel: 'Bản vẽ phác thảo / CAD kỹ thuật thô',
    afterLabel: 'Sơ đồ mặt bằng 3D hoàn chỉnh chuẩn Funda',
    specNote: 'Đối chiếu song song giữa bản vẽ kỹ thuật đầu vào và sơ đồ mặt bằng hoàn thiện',
    scopeIncluded: [
      'Vẽ lại sơ đồ tường, cửa đi, cửa sổ, ban công theo đúng tỷ lệ.',
      'Bố trí biểu tượng nội thất cơ bản (giường, tủ, bàn ghế, bếp, bồn tắm) để định hình công năng phòng.',
      'Ghi chú kích thước chiều dài x chiều rộng và diện tích tính bằng mét vuông (m²).',
      'Chèn biểu tượng la bàn định hướng và logo đơn vị môi giới/chủ đầu tư.',
    ],
    scopeExcluded: [
      'Khảo sát đo đạc thực địa tại bất động sản (LS Media vẽ dựa trên dữ liệu khách hàng gửi).',
      'Cấp chứng thư diện tích pháp lý (NEN 2580 tại Hà Lan) nếu chưa có thỏa thuận đo đạc kiểm định chính thức.',
      'Thay đổi vị trí cột chịu lực hoặc thiết kế lại công năng kiến trúc.',
    ],
    addons: [
      {
        id: 'addon-fp-3d-render',
        name: 'Nâng cấp từ 2D lên Mặt bằng 3D phối cảnh',
        desc: 'Dựng phối cảnh 3D nhìn từ trên xuống với đầy đủ vật liệu sàn gỗ, ánh sáng đổ bóng và nội thất sống động.',
        scopeNote: 'Tăng mức độ hấp dẫn thị giác trên brochure.',
        pricingNote: 'Tính phí nâng cấp theo từng tầng.',
      },
      {
        id: 'addon-fp-siteplan',
        name: 'Sơ đồ quy hoạch tổng thể khu đất (Siteplan)',
        desc: 'Vẽ sơ đồ ranh giới thửa đất, lối vào xe hơi, sân vườn và vị trí công trình so với đường giao thông.',
        scopeNote: 'Áp dụng cho biệt thự hoặc cụm nhà liền kề.',
        pricingNote: 'Báo giá theo diện tích tổng thể khu đất.',
      },
    ],
    pricingRules: {
      pricingMethod: 'Tính phí rõ ràng theo số lượng TẦNG (per floor) hoặc diện tích tổng thể đối với dự án lớn.',
      turnaroundTime: '24–48 giờ làm việc cho căn hộ tiêu chuẩn từ 1 đến 3 tầng.',
      kickoffConditions: 'Bắt đầu tính tiến độ khi nhận đủ bản phác thảo có thông số kích thước đọc rõ.',
      unitClarification: 'Mỗi tầng nhà hoặc mỗi căn hộ độc lập được tính là một đơn vị bản vẽ.',
      slaNote: 'Bảo đảm tiến độ 24h đối với khách hàng môi giới có hợp đồng định kỳ.',
    },
    reviewWorkflow: [
      {
        stepNumber: '01',
        title: 'Rà soát bản thảo đầu vào & Quy chuẩn kích thước',
        desc: 'Kỹ thuật viên kiểm tra kích thước các phòng, tính đóng kín của sơ đồ và đối chiếu tên phòng.',
        deliverableAtStep: 'Xác nhận bản vẽ đủ điều kiện lên khung.',
      },
      {
        stepNumber: '02',
        title: 'Vẽ sơ đồ, bố trí nội thất & Ghi chú diện tích',
        desc: 'Dựng tường, trổ cửa sổ, đặt biểu tượng thiết bị bếp, phòng tắm và tính diện tích từng không gian.',
        deliverableAtStep: 'Bản xem trước PDF để rà soát số đo.',
      },
      {
        stepNumber: '03',
        title: 'Nghiệm thu & Xuất tệp đa định dạng',
        desc: 'Chèn logo, kiểm tra hướng Bắc và xuất tệp Vector PDF cùng PNG nền trong suốt.',
        deliverableAtStep: 'Bộ tệp xuất bản chuẩn Funda/Immoweb.',
      },
    ],
    faqs: [
      {
        question: 'Tôi chỉ có bản phác thảo vẽ tay bằng bút chì có kích thước, LS Media có vẽ lại được không?',
        answer: 'Được. Đa số khách hàng môi giới của chúng tôi sử dụng bản vẽ phác thảo tay khi đi khảo sát nhà. Chỉ cần các con số kích thước và tên phòng đọc rõ ràng, đội ngũ kỹ thuật sẽ chuyển đổi thành bản vẽ số chuyên nghiệp.',
      },
      {
        question: 'Mặt bằng này có được chấp nhận trên cổng Funda của Hà Lan không?',
        answer: 'Có. Bản vẽ của chúng tôi tuân thủ chặt chẽ định dạng, tỷ lệ và phân chia lớp hiển thị theo tiêu chuẩn quy định của Funda (Hà Lan) và Immoweb (Bỉ).',
      },
      {
        question: 'LS Media có đến tận nơi đo nhà cho tôi không?',
        answer: 'Hiện tại nền tảng tập trung vào năng lực xử lý số hóa hình ảnh trực tuyến dựa trên tư liệu khách hàng cung cấp. Chúng tôi không quảng cáo hoặc cung cấp dịch vụ đo đạc địa chính tại hiện trường.',
      },
    ],
    relatedServiceIds: ['srv-photo-retouch', 'srv-3d-artist'],
  },

  // =========================================================================
  // F. VIDEO VÀ HOẠT ẢNH (srv-video-animation) - CẤU HÌNH ĐANG TẮT / CHƯA XÁC NHẬN
  // =========================================================================
  'hau-ky-video-hoat-anh-3d': {
    id: 'srv-video-animation',
    slug: 'hau-ky-video-hoat-anh-3d',
    name: 'Hậu kỳ video & Hoạt ảnh từ phối cảnh 3D',
    category: 'video_animation',
    tagline: 'Phân định rõ ràng: Hậu kỳ footage có sẵn, Hoạt ảnh 3D từ mô hình và Chuyển động tạo từ phối cảnh.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    benefits: [
      'Phân định minh bạch 3 loại hình: Biên tập video footage quay thật, Hoạt ảnh 3D camera fly-through từ mô hình kiến trúc, và Chuyển động motion từ ảnh tĩnh.',
      'Tuyệt đối không gộp chung mọi loại hình thành "video quay thực tế" để tránh hiểu lầm cho khách hàng.',
      'Tùy chọn tỷ lệ khung hình: 16:9 cho YouTube/Màn hình lớn và 9:16 dọc cho Instagram Reels / TikTok.',
      'Kiểm soát tính toàn vẹn hình học: Nếu dùng thuật toán tạo chuyển động, tường, cửa và cấu trúc phải bảo đảm không bị biến dạng kỳ dị.',
    ],
    suitableFor: [
      'Đơn vị phát triển dự án bất động sản cao cấp triển khai chiến dịch truyền thông đa kênh.',
      'Agency quảng cáo cần tài liệu nghe nhìn chuẩn điện ảnh cho sự kiện mở bán.',
      'Kiến trúc sư muốn giới thiệu câu chuyện thiết kế qua hành trình bước chân ảo (Walkthrough).',
    ],
    inputsRequired: [
      'Mô hình 3D hoàn chỉnh (đối với Hoạt ảnh 3D) HOẶC Bộ video thô (đối với Hậu kỳ Footage).',
      'Kịch bản phân cảnh mong muốn (Storyboard hoặc danh sách góc cần lướt qua).',
      'Định dạng xuất tệp mong muốn (Độ phân giải, tỷ lệ 16:9 hay 9:16, thời lượng ước tính 30s - 90s).',
    ],
    deliverablesReceived: [
      'Video thành phẩm xuất bản định dạng MP4 H.264 / H.265 hoặc Apple ProRes chuẩn màu.',
      'Bản quyền âm nhạc thương mại có giấy phép sử dụng hợp pháp.',
      'Bản phụ đề và đồ họa thông tin dự án theo nhận diện thương hiệu.',
    ],
    comparisonType: 'side_by_side',
    cadImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    renderImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    beforeLabel: 'Hồ sơ kịch bản phân cảnh 3D',
    afterLabel: 'Hoạt cảnh 3D kết xuất chuyển động hoàn thiện',
    specNote: 'Kiểm soát hình học chuẩn xác • Không biến dạng kết cấu • Phân loại rõ từng kỹ thuật sản xuất',
    scopeIncluded: [
      'Thiết lập quỹ đạo camera 3D mượt mà không gây chóng mặt cho người xem.',
      'Kết xuất chuỗi khung hình (Render sequence) ở tốc độ 30fps hoặc 60fps.',
      'Chỉnh màu điện ảnh (Color grading), hòa âm nhạc nền có bản quyền.',
      'Chèn tiêu đề thông số, diện tích, vị trí địa lý theo kịch bản.',
    ],
    scopeExcluded: [
      'Quay phim trực tiếp tại hiện trường hoặc bay flycam ngoài thực địa.',
      'Cam kết thời gian sản xuất siêu tốc khi chưa có kịch bản và dữ liệu 3D được duyệt.',
      'Công bố khả năng sản xuất bất kỳ loại video nào chưa được xác nhận trong quy trình nội bộ.',
    ],
    addons: [
      {
        id: 'addon-video-social-cut',
        name: 'Biên tập gói định dạng dọc (9:16 Reels/TikTok)',
        desc: 'Cắt gọt và tối ưu các điểm nhấn thị giác trong 30 giây đầu tiên cho các nền tảng di động.',
        scopeNote: 'Tối ưu kích thước chữ và nhịp điệu nhanh.',
        pricingNote: 'Tính phí gói biên tập bổ sung.',
      },
      {
        id: 'addon-video-voiceover',
        name: 'Lồng tiếng thuyết minh chuyên nghiệp (Voiceover)',
        desc: 'Thu âm thuyết minh bằng tiếng Anh, tiếng Hà Lan, tiếng Pháp hoặc tiếng Tây Ban Nha chuẩn bản xứ.',
        scopeNote: 'Bao gồm bản quyền sử dụng giọng đọc thương mại.',
        pricingNote: 'Báo giá theo độ dài kịch bản từ ngữ.',
      },
    ],
    pricingRules: {
      pricingMethod: 'Báo giá riêng biệt theo từng kịch bản (Story-based) và độ dài giây/phút kết xuất; không áp dụng đơn giá cố định.',
      turnaroundTime: 'Cần xác nhận cụ thể theo từng dự án (thông thường từ 7 đến 15 ngày làm việc).',
      kickoffConditions: 'Chỉ bắt đầu khi kịch bản phân cảnh và tài nguyên mô hình 3D đã được đóng băng phê duyệt.',
      unitClarification: 'Hiện tại dịch vụ này đang ở chế độ đánh giá năng lực thử nghiệm nội bộ, chưa kích hoạt thương mại đại trà.',
      slaNote: 'Liên hệ đội ngũ điều phối để trao đổi trực tiếp về khả năng đáp ứng.',
    },
    reviewWorkflow: [
      {
        stepNumber: '01',
        title: 'Thống nhất kịch bản phân cảnh & Quỹ đạo camera',
        desc: 'Xem trước đường đi của camera bằng video khối xám (Animatic) để chốt góc và nhịp độ.',
        deliverableAtStep: 'Video Animatic tốc độ thấp để chốt chuyển động.',
      },
      {
        stepNumber: '02',
        title: 'Kết xuất thử nghiệm khung hình chính & Kiểm tra AI',
        desc: 'Kiểm tra độ ổn định hình học của tường, cửa và ánh sáng, bảo đảm không có hiện tượng giật lắc.',
        deliverableAtStep: 'Bản xem trước có gắn mã thời gian (Timecode).',
      },
      {
        stepNumber: '03',
        title: 'Kết xuất hoàn chỉnh & Hòa âm bản quyền',
        desc: 'Xuất bản video phân giải cao 4K, chèn nhạc có bản quyền và nghiệm thu bàn giao.',
        deliverableAtStep: 'Bộ tệp Master Video MP4/ProRes hoàn chỉnh.',
      },
    ],
    faqs: [
      {
        question: 'Tại sao dịch vụ Video lại ghi trạng thái cần xác nhận?',
        answer: 'Theo nguyên tắc minh bạch của LS Media, chúng tôi chỉ mở cổng đặt hàng chính thức khi mọi khâu sản xuất và máy trạm render video đã hoàn tất quy chuẩn QA nội bộ. Quý khách vẫn có thể gửi trao đổi để nhận tư vấn riêng.',
      },
      {
        question: 'Video tạo chuyển động từ ảnh tĩnh (Image-to-Video) có bị biến dạng nhà không?',
        answer: 'Nếu sử dụng công nghệ tạo chuyển động AI, chúng tôi luôn có chuyên viên giám sát kiểm duyệt từng khung hình để loại bỏ mọi hiện tượng tường bị uốn lượn hay biến dạng cấu trúc kiến trúc.',
      },
      {
        question: 'LS Media có hỗ trợ xin giấy phép bay flycam tại châu Âu không?',
        answer: 'Không. Chúng tôi chỉ đảm nhận phần hậu kỳ video từ nguồn footage khách hàng gửi hoặc dựng hoạt ảnh 3D từ mô hình máy tính, không thực hiện các hoạt động quay chụp tại hiện trường.',
      },
    ],
    relatedServiceIds: ['srv-3d-artist', 'srv-floorplans'],
  },
};
