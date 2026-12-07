/* ==========================================================================
   CẤU HÌNH TRUNG TÂM — LÂM NHẬT NGÔN
   Dán trực tiếp link Video nền, link Ảnh, Radio, 4 Voice mẫu và Website tại đây.
   ========================================================================== */

window.CHARACTER_CONFIG = {
  // Giao diện mặc định: "light" hoặc "dark"
  defaultTheme: "light",

  // Video nền chạy toàn trang phía sau các khối kính mờ (.mp4 hoặc .webm)
  // Để trống "" nếu bạn muốn dùng nền gradient 5 sắc màu mặc định
  backgroundVideo: {
    url: "",
    poster: "",      // Link ảnh tĩnh hiển thị trong lúc chờ video tải (tùy chọn)
    defaultMuted: true
  },

  // Các đường dẫn liên kết ngoài
  links: {
    mainWebsite: "https://vennelwyn-del.github.io/", // Thay bằng link Website chính của bạn
    aiStudio: "https://aistudio.google.com/"        // Thay bằng link Google AI Studio hoặc link prompt của bạn
  },

  // Link hình ảnh (Để trống "" sẽ tự động hiển thị khung chữ Hán tối giản)
  images: {
    gateAvatar: "",      // Ảnh đại diện tròn ở màn hình Gate Intro
    portrait: "",        // Ảnh chân dung trong khung vòm chính
    scene: "",           // Ảnh thu nhỏ ở trình phát nhạc & khung cảnh Thượng Hải
    wardrobeWork: "",    // Ảnh áo blouse trắng & kính gọng mảnh
    wardrobeCoat: "",    // Ảnh áo măng tô / sơ mi công sở
    wardrobeHome: "",    // Ảnh áo len tại căn hộ cùng mèo trắng
    wardrobeDetail: "",  // Ảnh chi tiết khuyên tai bạc / hoa trà / chim nhỏ
    locRoom402: "",      // Ảnh Phòng Trị liệu Tâm lý 402
    locApartment: "",    // Ảnh căn hộ chung cư đường Thụy Kim Nhị
    locGarden: "",       // Ảnh ghế đá sân vườn Bệnh viện Thụy Kim
    locOrphanage: ""     // Ảnh Viện mồ côi Hướng Dương
  },

  // Danh sách phát Radio Thượng Hải FM (Hỗ trợ link .mp3 trực tiếp; để trống url sẽ bật âm thanh mưa nhẹ mặc định)
  radioPlaylist: [
    {
      title: "Thượng Hải Đêm Mưa · Ambient",
      subtitle: "Âm thanh mưa nhẹ & chuông thủy tinh êm dịu",
      url: "",
      durationText: "∞"
    },
    {
      title: "Hành Lang Bệnh Viện Thụy Kim",
      subtitle: "Nhạc nền không lời (Dán link .mp3 vào js/config.js)",
      url: "",
      durationText: "03:45"
    },
    {
      title: "Hương Hoa Trà Trắng",
      subtitle: "Giai điệu thư giãn buổi tối (Dán link .mp3 vào js/config.js)",
      url: "",
      durationText: "04:12"
    }
  ],

  // 4 Voice mẫu (Dán 4 link file âm thanh .mp3 vào trường audioUrl của từng mục)
  voiceLines: [
    {
      id: "v1",
      label: "Voice 01 · Phiên tham vấn tại Phòng 402",
      text: "“Cậu chỉ cần thả lỏng hai bả vai xuống khỏi thành ghế và hít thở chậm lại cùng tôi một lát thôi.”",
      audioUrl: ""
    },
    {
      id: "v2",
      label: "Voice 02 · Ranh giới nguyên tắc an toàn",
      text: "“Sự sơ suất dù nhỏ nhất cũng là đánh cược với an toàn của người khác — việc này không có ngoại lệ.”",
      audioUrl: ""
    },
    {
      id: "v3",
      label: "Voice 03 · Khi vô tình chột dạ vì quên lời hứa",
      text: "“Xin lỗi cậu, lúc nãy hồ sơ đè khuất mẩu giấy ghi chú trên bàn... Tôi đi xử lý ngay cho cậu đây.”",
      audioUrl: ""
    },
    {
      id: "v4",
      label: "Voice 04 · Sau giờ tan ca tại căn hộ riêng",
      text: "“Tôi tháo kính ra rồi, giờ không còn là giờ làm việc nữa. Để tôi đi pha tách trà hoa trà ấm cho cậu.”",
      audioUrl: ""
    }
  ]
};