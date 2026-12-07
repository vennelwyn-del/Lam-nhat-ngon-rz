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
    url: "assets/bg.mp4",
    poster: "assets/bgposter.jpg", // Link ảnh tĩnh hiển thị trong lúc chờ video tải (tùy chọn)
    defaultMuted: true
  },

  // Các đường dẫn liên kết ngoài
  links: {
    mainWebsite: "https://vennelwyn-del.github.io/Baoungdoinhau/", // Thay bằng link Website chính của bạn
    aiStudio: "https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%2210QfcSAJ_swSH0pOUGT91hQmvTms9EVdB%22%5D,%22action%22:%22open%22,%22userId%22:%22115575746392317824834%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing" // Thay bằng link Google AI Studio hoặc link bot của bạn
  },

  // Link hình ảnh (Để trống "" sẽ tự động hiển thị khung chữ Hán tối giản)
  images: {
    gateAvatar: "assets/gateavatar.png",     // Ảnh đại diện tròn ở màn hình Gate Intro
    portrait: "assets/portrait.png",       // Ảnh chân dung trong khung vòm chính
    scene: "assets/scene.jpg",          // Ảnh thu nhỏ ở trình phát nhạc & khung cảnh Thượng Hải
    wardrobeWork: "assets/wardrobework.png",   // Ảnh áo blouse trắng & kính gọng mảnh
    wardrobeCoat: "assets/wardrobecoat.png",   // Ảnh áo măng tô / sơ mi công sở
    wardrobeHome: "assets/wardrobehome.png",   // Ảnh áo len tại căn hộ cùng mèo trắng
    wardrobeDetail: "assets/wardrobedetail.png", // Ảnh chi tiết khuyên tai bạc / hoa trà / chim nhỏ
    locRoom402: "assets/locroom402.png",     // Ảnh Phòng Trị liệu Tâm lý 402
    locApartment: "assets/locapart.png",   // Ảnh căn hộ chung cư đường Thụy Kim Nhị
    locGarden: "assets/lookgarden.png",      // Ảnh ghế đá sân vườn Bệnh viện Thụy Kim
    locOrphanage: "assets/locor.png"    // Ảnh Viện mồ côi Hướng Dương
  },

  // Danh sách phát Radio Thượng Hải FM (Hỗ trợ link .mp3 trực tiếp; để trống url sẽ bật âm thanh mưa nhẹ mặc định)
  radioPlaylist: [
    {
      title: "一生的爱 x 爱以为常",
      subtitle: "Quinvy x Ray/C Remix",
      url: "assets/radio1.mp3",
      durationText: "04:18"
    },
    {
      title: "忘了​​",
      subtitle: "周林枫​",
      url: "assets/radio2.mp3",
      durationText: "04:28"
    },
    {
      title: "無人之島",
      subtitle: "任然",
      url: "assets/radio3.mp3",
      durationText: "04:45"
    }
  ],

  // 4 Voice mẫu (Dán 4 link file âm thanh .mp3 vào trường audioUrl của từng mục)
  voiceLines: [
    {
      id: "v1",
      label: "01 · Phiên tham vấn tại Phòng 402",
      text: "“Cậu chỉ cần thả lỏng hai bả vai xuống khỏi thành ghế và hít thở chậm lại cùng tôi một lát thôi.”",
      audioUrl: "assets/voice1.mp3"
    },
    {
      id: "v2",
      label: "02 · Ranh giới nguyên tắc an toàn",
      text: "“Đây không phải chuyện bất cẩn đâu. Quy trình an toàn kiểm tra thiếu một bước thôi là đang đem mạng người ra đùa rồi. Không có lần sau, việc này không thương lượng.”",
      audioUrl: "assets/voice2.mp3"
    },
    {
      id: "v3",
      label: "03 · Khi vô tình chột dạ vì quên lời hứa",
      text: "“Xin lỗi, vừa nãy... tôi thật sự không cố ý quên đâu. Tập hồ sơ trên bàn đè mất tờ giấy nhớ xuống dưới nên tôi không lật thấy. Cậu ngồi đợi một chút, tôi đi làm ngay cho cậu đây, quay lại liền.",
      audioUrl: "assets/voice3.mp3"
    },
    {
      id: "v4",
      label: "04 · Sau giờ tan ca tại căn hộ riêng",
      text: "“Tháo kính ra dễ chịu hẳn... nay trực ca ồn quá. Cậu qua sofa ngồi trước đi, cẩn thận kẻo giẫm trúng đuôi mèo đấy. Tôi đi đun nước, lát pha cho cậu cốc trà hoa trà nóng.”",
      audioUrl: "assets/voice4.mp3"
    }, 
    {
      id: "v5", 
      label: "05 · Lúc yêu đương",
      text: "“Chạy đi đâu thế, đưa tay đây nào. Sao lúc nào cũng lạnh thế này... đút vào túi áo anh sưởi ấm đi. Ừ, chuyện của em có việc nào anh không để trong lòng đâu? Bình thường trí nhớ có tệ đến mấy, chuyện liên quan tới em anh cũng không dám quên.”", 
      audioUrl: "assets/voice5.mp3"
    }, 
    {
      id: "v6", 
      label: "06 · Khi có việc cần bàn bạc",
      text: "“Đừng cắn môi... nhả ra, cắn rách mất đấy. Xích lại gần chút, chân đừng gồng căng thế... nghe lời, thở chậm lại nào. Ưm... đúng rồi, đừng cựa quậy nữa... cứ áp sát thế này nữa là anh không nhịn nổi nữa đâu.”",
      audioUrl: "assets/voice6.mp3"
    }
  ]
};