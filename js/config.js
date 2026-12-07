/* ========================================================================== 
   CẤU HÌNH TRUNG TÂM — LÂM NHẬT NGÔN
   Dán trực tiếp link ảnh, link nhạc MP3, Website chính và Google AI Studio tại đây.
  ========================================================================== 

window.CHARACTER_CONFIG = {
  // Giao diện mặc định: "light" hoặc "dark"
  defaultTheme: "light",

  // Các đường dẫn liên kết ngoài
  links: {
    mainWebsite: "https://vennelwyn-del.github.io/", // Thay bằng link Website chính của bạn
    aiStudio: "https://aistudio.google.com/"        // Thay bằng link Google AI Studio hoặc link bot của bạn
  },

  // Link ảnh (Để trống "" nếu chưa có ảnh — Web sẽ tự hiển thị khung chữ Hán thay thế)
  images: {
    gateAvatar: "",      // Ảnh tròn ở màn hình Gate Intro
    portrait: "",        // Ảnh chân dung chính của Lâm Nhật Ngôn
    scene: "",           // Ảnh khung cảnh Thượng Hải / Bệnh viện Thụy Kim
    wardrobeWork: "",    // Ảnh áo blouse trắng & kính gọng mảnh
    wardrobeCoat: "",    // Ảnh áo măng tô / sơ mi công sở
    wardrobeHome: "",    // Ảnh áo len ở căn hộ cùng mèo trắng
    wardrobeDetail: "",  // Ảnh chi tiết khuyên tai bạc / hoa trà / chim nhỏ
    locRoom402: "",      // Ảnh Phòng Trị liệu Tâm lý 402
    locApartment: "",    // Ảnh căn hộ chung cư đường Thụy Kim Nhị
    locGarden: "",       // Ảnh ghế đá sân vườn Bệnh viện Thụy Kim
    locOrphanage: ""     // Ảnh Viện mồ côi Hướng Dương
  },

  // Danh sách phát Radio Thượng Hải FM (Hỗ trợ link .mp3 trực tiếp; nếu để trống url, web tự bật âm thanh nền mưa dịu nhẹ)
  radioPlaylist: [
    {
      title: "Thượng Hải Đêm Mưa · Ambient",
      subtitle: "Tiếng mưa nhẹ & chuông thủy tinh êm dịu",
      url: "",
      durationText: "∞"
    },
    {
      title: "Hành Lang Bệnh Viện Thụy Kim",
      subtitle: "Giai điệu piano tĩnh lặng (Dán link .mp3 vào config.js)",
      url: "",
      durationText: "03:45"
    },
    {
      title: "Hương Hoa Trà Trắng",
      subtitle: "Nhạc nền không lời buổi tối (Dán link .mp3 vào config.js)",
      url: "",
      durationText: "04:12"
    }
  ],
  // Các câu thoại mẫu cho phần Voice Showcase (Có thể gắn link file ghi âm .mp3 vào audioUrl)
  voiceLines: [
    {
      id: "v1",
      label: "Phiên tham vấn tại Phòng 402",
      text: "“Cậu chỉ cần thả lỏng hai bả vai xuống khỏi thành ghế và hít thở chậm lại cùng tôi một lát thôi.”",
      audioUrl: ""
    },
    {
      id: "v2",
      label: "Ranh giới nguyên tắc an toàn",
      text: "“Sự sơ suất dù nhỏ nhất cũng là đánh cược với an toàn của người khác — việc này không có ngoại lệ.”",
      audioUrl: ""
    },
    {
      id: "v3",
      label: "Sau giờ tan ca tại căn hộ",
      text: "“Tôi tháo kính ra rồi, giờ không còn là giờ làm việc nữa. Để tôi đi pha tách trà hoa trà ấm cho cậu.”",
      audioUrl: ""
    }
  ]
};
*/