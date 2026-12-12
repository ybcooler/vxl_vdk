// Mỗi id phải duy nhất. h là chương, c là đáp án đúng (A=0, B=1, C=2, D=3).
const bank = [
  {
    "id": "P1",
    "h": 1,
    "q": "Đồng hồ thông minh cần một chip tích hợp Flash, RAM, ADC, UART và timer. Chọn gì?",
    "a": [
      "MCU",
      "MPU cần RAM ngoài",
      "ADC rời",
      "Bộ nhớ Flash"
    ],
    "c": 0,
    "e": "MCU tích hợp CPU, bộ nhớ và ngoại vi nên giảm số linh kiện.",
    "p": 3,
    "img": ""
  },
  {
    "id": "P2",
    "h": 1,
    "q": "Ứng dụng phù hợp nhất với MPU có RAM ngoài hàng GB?",
    "a": [
      "Nháy LED",
      "Đọc một nút",
      "Máy trạm chạy hệ điều hành đầy đủ",
      "Tạo PWM đơn giản"
    ],
    "c": 2,
    "e": "Máy trạm cần bộ nhớ lớn và hệ điều hành phức tạp.",
    "p": 3,
    "img": ""
  },
  {
    "id": "P3",
    "h": 1,
    "q": "Harvard giúp STM32 tăng thông lượng bằng cách nào?",
    "a": [
      "Nạp lệnh và đọc dữ liệu đồng thời",
      "Bỏ bước giải mã",
      "Loại bỏ RAM",
      "Luôn hoàn tất mọi lệnh trong một chu kỳ"
    ],
    "c": 0,
    "e": "Đường truy cập lệnh và dữ liệu tách biệt cho phép hai thao tác chồng lấp.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P4",
    "h": 1,
    "q": "Vì sao đọc RAM có thể làm chậm nạp lệnh trong Von Neumann cổ điển?",
    "a": [
      "Thiếu PC",
      "Tranh chấp bus chung",
      "IR bị xóa",
      "RAM chỉ cho ghi"
    ],
    "c": 1,
    "e": "Hai truy cập cùng cần đường truyền dùng chung.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P5",
    "h": 1,
    "q": "Bộ đệm được malloc cấp phát thường nằm ở đâu?",
    "a": [
      "Stack",
      "Heap",
      "IR",
      "Flash"
    ],
    "c": 1,
    "e": "Heap phục vụ cấp phát động. Biến con trỏ có thể nằm ở vị trí khác.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P6",
    "h": 1,
    "q": "Khi thực thi LDR R0,[R1], khối nào phát tín hiệu điều khiển đọc bộ nhớ?",
    "a": [
      "PC",
      "Control Unit",
      "IR",
      "Bộ đếm timer"
    ],
    "c": 1,
    "e": "CU điều phối đọc. Khối tính địa chỉ và bộ phận truy cập bộ nhớ cũng tham gia, tùy kiến trúc.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P7",
    "h": 1,
    "q": "Nhánh được lấy, pipeline đã nạp lệnh tuần tự sai đường. Xử lý thế nào?",
    "a": [
      "Ghi kết quả lệnh sai",
      "Hủy lệnh sai và nạp từ đích",
      "Xóa RAM",
      "Bỏ qua nhánh"
    ],
    "c": 1,
    "e": "Các lệnh sai đường không được phép cập nhật trạng thái kiến trúc.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P8",
    "h": 1,
    "q": "Kết quả cộng dùng ngay ở lệnh kế, tránh RAM. Lưu ở đâu?",
    "a": [
      "Flash",
      "Thanh ghi đa dụng",
      "Bus điều khiển",
      "Vector ngắt"
    ],
    "c": 1,
    "e": "Thanh ghi giữ toán hạng sát khối thực thi.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P9",
    "h": 1,
    "q": "Khi phải lưu biến tự động và địa chỉ trả về xuống RAM, thường dùng vùng nào?",
    "a": [
      "Heap",
      "Flash",
      "Vùng ngoại vi",
      "Stack"
    ],
    "c": 3,
    "e": "Khung gọi hàm dùng stack. Một số giá trị có thể chỉ ở thanh ghi.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P10",
    "h": 1,
    "q": "Vì sao không sửa lệnh trong Flash như ghi biến RAM?",
    "a": [
      "Cần quy trình lập trình hoặc xóa Flash",
      "Flash mất dữ liệu khi tắt",
      "CPU không thể đọc Flash",
      "Flash là thanh ghi"
    ],
    "c": 0,
    "e": "Flash có quy tắc ghi và xóa riêng, vẫn có thể lập trình lại nếu được phép.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P11",
    "h": 1,
    "q": "Tín hiệu Read/Write thuộc bus nào?",
    "a": [
      "Địa chỉ",
      "Điều khiển",
      "Dữ liệu",
      "Âm thanh"
    ],
    "c": 1,
    "e": "Địa chỉ chọn nơi truy cập, dữ liệu mang giá trị, điều khiển chọn thao tác.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P12",
    "h": 1,
    "q": "Truy cập array[i] bằng địa chỉ nền và độ lệch theo i là kiểu nào?",
    "a": [
      "Tức thời",
      "Chỉ thanh ghi",
      "Chỉ số",
      "Trực tiếp cố định"
    ],
    "c": 2,
    "e": "Địa chỉ phần tử bằng base + i × kích thước phần tử.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P13",
    "h": 1,
    "q": "Trong ADD R1,R2,#100, số 100 dùng định địa chỉ gì?",
    "a": [
      "Gián tiếp",
      "Stack",
      "Chỉ số",
      "Tức thời"
    ],
    "c": 3,
    "e": "Hằng số mã hóa ngay trong lệnh.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P14",
    "h": 1,
    "q": "Flash, RAM và thanh ghi ngoại vi có địa chỉ nền riêng trong cùng không gian. Đây là gì?",
    "a": [
      "Memory-mapped I/O",
      "Chỉ I/O bằng lệnh IN/OUT",
      "DMA bắt buộc",
      "Cache riêng"
    ],
    "c": 0,
    "e": "Lệnh load/store có thể truy cập thanh ghi ngoại vi qua địa chỉ.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P15",
    "h": 1,
    "q": "Tách MOV AX,[BX+100] thành ADD và LDR minh họa điều gì?",
    "a": [
      "RISC không đọc được RAM",
      "Có thể cần nhiều lệnh đơn giản",
      "CISC luôn nhanh gấp đôi",
      "ADD tự đọc RAM"
    ],
    "c": 1,
    "e": "Ví dụ tách tính địa chỉ và đọc bộ nhớ. Một số ISA còn hỗ trợ load kèm offset.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P16",
    "h": 1,
    "q": "Nhóm nào chỉ gồm các kiến trúc thường xếp loại RISC?",
    "a": [
      "ARM Cortex, MIPS, RISC-V",
      "x86, ARM, MIPS",
      "x86, x64, ARM",
      "RISC-V, x86, MIPS"
    ],
    "c": 0,
    "e": "x86 thuộc họ CISC.",
    "p": 4,
    "img": ""
  },
  {
    "id": "P17",
    "h": 1,
    "q": "Nhiều CPU x86 hiện đại xử lý lệnh CISC nội bộ ra sao?",
    "a": [
      "Giải mã thành micro-ops",
      "Chạy mã ARM trực tiếp",
      "Không giải mã",
      "Bỏ pipeline"
    ],
    "c": 0,
    "e": "Vi thao tác giúp lõi lập lịch các bước đơn giản hơn.",
    "p": 5,
    "img": ""
  },
  {
    "id": "P18",
    "h": 1,
    "q": "Nhà máy giữ x86 khi nâng cấp để làm gì?",
    "a": [
      "Tương thích phần mềm cũ",
      "Loại bỏ mọi ngắt",
      "Bỏ RAM ngoài",
      "Luôn giảm điện năng"
    ],
    "c": 0,
    "e": "Giữ ISA giúp tái sử dụng chương trình nhị phân phù hợp.",
    "p": 5,
    "img": ""
  },
  {
    "id": "P19",
    "h": 1,
    "q": "Hệ thời gian thực cứng phải phản ứng trong vài ms mọi lần. Tiêu chí quan trọng nhất?",
    "a": [
      "Tốc độ trung bình",
      "Dung lượng Flash lớn nhất",
      "Đáp ứng trường hợp xấu nhất trong hạn",
      "Nhiều lệnh nhất"
    ],
    "c": 2,
    "e": "Đáp ứng trung bình nhanh vẫn có thể trễ deadline.",
    "p": 5,
    "img": ""
  },
  {
    "id": "P20",
    "h": 1,
    "q": "RISC viết đầy đủ là gì?",
    "a": [
      "Reduced Instruction Set Computer",
      "Rapid Integrated System Clock",
      "Random Instruction Set Control",
      "Reduced Interrupt System Core"
    ],
    "c": 0,
    "e": "Reduced Instruction Set chỉ tập lệnh rút gọn.",
    "p": 5,
    "img": ""
  },
  {
    "id": "P21",
    "h": 1,
    "q": "Điểm phân biệt Harvard cổ điển với Von Neumann?",
    "a": [
      "Không dùng thanh ghi",
      "Một bus chung",
      "Tách bộ nhớ và bus lệnh, dữ liệu",
      "Không có lệnh nhảy"
    ],
    "c": 2,
    "e": "Harvard cho phép đường lệnh và dữ liệu hoạt động độc lập.",
    "p": 5,
    "img": ""
  },
  {
    "id": "P22",
    "h": 1,
    "q": "Lệnh tuần tự dài 4 byte tại 0x08000100. Địa chỉ nạp kế tiếp?",
    "a": [
      "0x08000104",
      "0x08000101",
      "0x08000108",
      "0x08000100"
    ],
    "c": 0,
    "e": "Cộng 4 byte vào địa chỉ hiện tại.",
    "p": 5,
    "img": ""
  },
  {
    "id": "P23",
    "h": 1,
    "q": "Pipeline 5 tầng, một chu kỳ mỗi tầng, 10 lệnh không stall. Tổng chu kỳ?",
    "a": [
      "50",
      "14",
      "15",
      "10"
    ],
    "c": 1,
    "e": "5 chu kỳ cho lệnh đầu và 9 chu kỳ cho 9 lệnh sau.",
    "p": 5,
    "img": ""
  },
  {
    "id": "P24",
    "h": 2,
    "q": "Tại sao chân ADC ở chế độ analog tắt bộ đệm vào số?",
    "a": [
      "Tăng số bit ADC",
      "Hạn chế dòng và nhiễu ở mức trung gian",
      "Kéo tín hiệu lên VDD",
      "Tạo xung clock"
    ],
    "c": 1,
    "e": "Điện áp analog có thể nằm giữa hai mức logic.",
    "p": 8,
    "img": ""
  },
  {
    "id": "P25",
    "h": 2,
    "q": "Nhấn nối VDD, nhả cần mức 0, không điện trở ngoài. Chọn gì?",
    "a": [
      "Input pull-up",
      "Input pull-down",
      "Floating",
      "Analog"
    ],
    "c": 1,
    "e": "Điện trở kéo xuống xác định mức khi nút hở.",
    "p": 8,
    "img": ""
  },
  {
    "id": "P26",
    "h": 2,
    "q": "Open-drain kéo thấp, ghi DR=1, không có pull-up hay nguồn lái khác. Kết quả?",
    "a": [
      "Hi-Z, mức không xác định",
      "Luôn HIGH",
      "Luôn LOW",
      "Tự tạo PWM"
    ],
    "c": 0,
    "e": "Ghi 1 tắt transistor kéo xuống, không chủ động cấp mức cao.",
    "p": 8,
    "img": ""
  },
  {
    "id": "P27",
    "h": 2,
    "q": "Nhiều board chỉ được kéo lên khi báo động, nghỉ LOW. Theo mô hình wired-OR cần gì?",
    "a": [
      "Open-source và pull-down",
      "Open-drain kéo thấp và pull-up",
      "Nối chung push-pull",
      "Chỉ dùng pull-up"
    ],
    "c": 0,
    "e": "PDF gọi là open-drain high. Cần ngõ ra chỉ cấp dòng rồi nhả, không phải open-drain kéo thấp thông thường.",
    "p": 8,
    "img": ""
  },
  {
    "id": "P28",
    "h": 2,
    "q": "Quét keypad 4×4 cần mức nghỉ yếu có thể đổi chiều theo pha quét. Chọn phương án nào?",
    "a": [
      "Luôn floating",
      "Nối cứng VDD",
      "Nối cứng GND",
      "Chọn pull-up hoặc pull-down yếu theo pha"
    ],
    "c": 3,
    "e": "Chọn hướng kéo thích hợp từng pha. Không mặc định STM32 cho bật hai điện trở cùng lúc.",
    "p": 8,
    "img": ""
  },
  {
    "id": "P29",
    "h": 2,
    "q": "PA9 làm USART1_TX trên STM32F103 dùng chế độ nào?",
    "a": [
      "Analog",
      "Input pull-up",
      "AF open-drain",
      "AF push-pull"
    ],
    "c": 3,
    "e": "Bộ USART điều khiển đầu ra cả cao và thấp.",
    "p": 8,
    "img": ""
  },
  {
    "id": "P30",
    "h": 2,
    "q": "PB6 và PB7 làm I2C1 trên STM32F103 cần gì?",
    "a": [
      "AF push-pull",
      "Analog",
      "Floating không kéo",
      "AF open-drain và pull-up"
    ],
    "c": 3,
    "e": "SDA và SCL phải nhả đường để thiết bị khác kéo thấp.",
    "p": 9,
    "img": ""
  },
  {
    "id": "P31",
    "h": 2,
    "q": "LED nối VDD qua R tới GPIO push-pull. DR=0 thì sao?",
    "a": [
      "LED tắt",
      "LED sáng, chân hút dòng",
      "Chân Hi-Z",
      "GPIO cấp dòng lên VDD"
    ],
    "c": 1,
    "e": "Dòng đi từ VDD qua LED xuống chân mức thấp.",
    "p": 9,
    "img": ""
  },
  {
    "id": "P32",
    "h": 2,
    "q": "Nút nối GND không có điện trở ngoài. Chọn cấu hình nào?",
    "a": [
      "Input pull-down",
      "Input floating",
      "Output HIGH",
      "Input pull-up"
    ],
    "c": 3,
    "e": "Nhả đọc 1, nhấn đọc 0.",
    "p": 9,
    "img": ""
  },
  {
    "id": "P33",
    "h": 2,
    "q": "WWDG khác IWDG ở đặc điểm nào theo đề?",
    "a": [
      "Không thể reset",
      "Chỉ dùng khi ADC chạy",
      "Bắt buộc dùng LSI độc lập",
      "Refresh quá sớm cũng có thể reset"
    ],
    "c": 3,
    "e": "WWDG giới hạn cửa sổ nạp lại.",
    "p": 9,
    "img": ""
  },
  {
    "id": "P34",
    "h": 2,
    "q": "Clock 64 MHz, PSC=63, PWM đếm lên 400 Hz. ARR?",
    "a": [
      "2500",
      "2499",
      "1599",
      "399"
    ],
    "c": 1,
    "e": "64 MHz / 64 / 400 = 2500 bước nên ARR = 2499.",
    "p": 9,
    "img": ""
  },
  {
    "id": "P35",
    "h": 2,
    "q": "Clock 48 MHz, ARR=499, PWM 2 kHz. PSC?",
    "a": [
      "48",
      "95",
      "47",
      "23"
    ],
    "c": 2,
    "e": "48 000 000 / (500 × 2000) − 1 = 47.",
    "p": 9,
    "img": ""
  },
  {
    "id": "P36",
    "h": 2,
    "q": "72 MHz, PSC=7199, ARR=49. ISR đảo chân mỗi ngắt. Tần số sóng?",
    "a": [
      "200 Hz",
      "50 Hz",
      "1 kHz",
      "100 Hz"
    ],
    "c": 3,
    "e": "Ngắt mỗi 5 ms. Hai lần đảo tạo chu kỳ 10 ms.",
    "p": 9,
    "img": ""
  },
  {
    "id": "P37",
    "h": 2,
    "q": "PWM mode 1, ARR=399, duty 30%. CCR?",
    "a": [
      "119",
      "120",
      "280",
      "30"
    ],
    "c": 1,
    "e": "0,3 × 400 = 120.",
    "p": 10,
    "img": ""
  },
  {
    "id": "P38",
    "h": 2,
    "q": "Bước duty tối đa 0,5 điểm phần trăm. ARR nhỏ nhất?",
    "a": [
      "200",
      "99",
      "199",
      "198"
    ],
    "c": 2,
    "e": "100/(ARR+1) ≤ 0,5 nên cần ít nhất 200 bước.",
    "p": 10,
    "img": ""
  },
  {
    "id": "P39",
    "h": 2,
    "q": "Xung cao 15 ms, thấp 35 ms. Tần số và duty?",
    "a": [
      "20 Hz, 30%",
      "20 Hz, 70%",
      "50 Hz, 30%",
      "15 Hz, 35%"
    ],
    "c": 0,
    "e": "T = 50 ms. D = 15/50.",
    "p": 10,
    "img": ""
  },
  {
    "id": "P40",
    "h": 2,
    "q": "Buzzer 25 Hz, duty 40%. Thời gian thấp?",
    "a": [
      "16 ms",
      "24 ms",
      "40 ms",
      "10 ms"
    ],
    "c": 1,
    "e": "T = 40 ms, thấp 60% chu kỳ.",
    "p": 10,
    "img": ""
  },
  {
    "id": "P41",
    "h": 2,
    "q": "TIM3 ARR=999, CCR1=300, CCR2=700, mode 1 tích cực cao. Hai kênh có gì?",
    "a": [
      "Khác tần số, cùng duty",
      "Cùng duty 50%",
      "Cùng tần số, duty 30% và 70%",
      "Cùng tần số, duty 70% và 30%"
    ],
    "c": 2,
    "e": "Dùng chung bộ đếm, mỗi kênh có ngưỡng so sánh riêng.",
    "p": 11,
    "img": ""
  },
  {
    "id": "P42",
    "h": 2,
    "q": "ADC 12 bit, Vref=3,3 V, mã 3103. Vin gần nhất?",
    "a": [
      "1,65 V",
      "3,10 V",
      "0,80 V",
      "2,50 V"
    ],
    "c": 3,
    "e": "3103 × 3,3 / 4095 ≈ 2,50 V.",
    "p": 11,
    "img": ""
  },
  {
    "id": "P43",
    "h": 2,
    "q": "ADC 14 MHz, lấy mẫu 28,5 chu kỳ, chuyển đổi 12,5 chu kỳ. Tốc độ tối đa gần nhất?",
    "a": [
      "341 nghìn mẫu/s",
      "491 nghìn mẫu/s",
      "1,12 triệu mẫu/s",
      "14 triệu mẫu/s"
    ],
    "c": 0,
    "e": "14 MHz / (28,5 + 12,5) ≈ 341463 mẫu/s.",
    "p": 11,
    "img": ""
  },
  {
    "id": "P44",
    "h": 2,
    "q": "Schmitt có ngưỡng lên 2 V, xuống 1 V. Tăng từ 0,3 V đang đọc 0 đến 1,6 V. Đọc gì?",
    "a": [
      "1",
      "Luôn dao động",
      "0",
      "Hi-Z"
    ],
    "c": 2,
    "e": "Chưa vượt ngưỡng lên nên giữ 0.",
    "p": 11,
    "img": ""
  },
  {
    "id": "P45",
    "h": 2,
    "q": "Nút nối GND, kéo lên 3,3 V qua 33 kΩ. Dòng khi nhấn?",
    "a": [
      "0,1 mA",
      "1 mA",
      "10 mA",
      "0,01 mA"
    ],
    "c": 0,
    "e": "I = 3,3 / 33000 A.",
    "p": 11,
    "img": ""
  },
  {
    "id": "P46",
    "h": 2,
    "q": "Timer 48 MHz, ngắt 10 ms. Chọn PSC và ARR.",
    "a": [
      "4799 và 99",
      "479 và 99",
      "4800 và 100",
      "4799 và 999"
    ],
    "c": 0,
    "e": "(4799+1)(99+1) / 48 MHz = 0,01 s.",
    "p": 12,
    "img": ""
  },
  {
    "id": "P47",
    "h": 2,
    "q": "PWM ARR=999, duty 25%. CCR?",
    "a": [
      "250",
      "249",
      "750",
      "25"
    ],
    "c": 0,
    "e": "1000 bước × 25% = 250.",
    "p": 12,
    "img": ""
  },
  {
    "id": "P48",
    "h": 2,
    "q": "ADC 12 bit, 3,3 V, mã 2048. Vin gần nhất?",
    "a": [
      "0,825 V",
      "3,3 V",
      "1,65 V",
      "2,48 V"
    ],
    "c": 2,
    "e": "2048 gần nửa thang 4095.",
    "p": 12,
    "img": ""
  },
  {
    "id": "P49",
    "h": 3,
    "q": "Parity chẵn, hai bit data bị lật, parity giữ nguyên. Điều gì xảy ra?",
    "a": [
      "Luôn báo PE",
      "Tự sửa hai bit",
      "Luôn báo overrun",
      "Parity không phát hiện lỗi này"
    ],
    "c": 3,
    "e": "Đảo hai bit bảo toàn tính chẵn lẻ.",
    "p": 16,
    "img": ""
  },
  {
    "id": "P50",
    "h": 3,
    "q": "UART nhận chậm cần yêu cầu bên phát tạm dừng bằng phần cứng. Dùng gì?",
    "a": [
      "RTS/CTS",
      "Parity",
      "Thêm bit Start",
      "DMA bên phát"
    ],
    "c": 0,
    "e": "RTS/CTS báo khả năng tiếp nhận để điều tiết luồng.",
    "p": 16,
    "img": ""
  },
  {
    "id": "P51",
    "h": 3,
    "q": "STM32F103 tính parity vào Word Length. Cấu hình 8E1 cần gì?",
    "a": [
      "9 bits, Even, 1 stop",
      "8 bits, Even, 1 stop",
      "9 bits, Odd, 1 stop",
      "8 bits, None, 1 stop"
    ],
    "c": 0,
    "e": "8 data + 1 parity = 9 bit trong trường Word Length.",
    "p": 16,
    "img": ""
  },
  {
    "id": "P52",
    "h": 3,
    "q": "SPI đọc sai khi gắn slave thứ hai dù chỉ một CS được kích hoạt. Nghi ngờ gì?",
    "a": [
      "Thiếu parity",
      "SDA bị kéo thấp",
      "Thiếu bit Stop",
      "Slave không được chọn vẫn lái MISO"
    ],
    "c": 3,
    "e": "Slave không được chọn phải nhả MISO để tránh tranh chấp.",
    "p": 16,
    "img": ""
  },
  {
    "id": "P53",
    "h": 3,
    "q": "I²C đọc 6 byte, ở xung 9 của byte cuối master làm gì?",
    "a": [
      "Nhả SDA để NACK",
      "Kéo thấp để ACK",
      "Phát địa chỉ mới thay bit thứ 9",
      "Đảo SCL thành dữ liệu"
    ],
    "c": 0,
    "e": "NACK báo kết thúc đọc trước STOP hoặc START lặp.",
    "p": 16,
    "img": ""
  },
  {
    "id": "P54",
    "h": 3,
    "q": "Vì sao dùng repeated START giữa ghi số thanh ghi và đọc?",
    "a": [
      "Bỏ byte địa chỉ đọc",
      "Tăng gấp đôi SCL",
      "Giữ quyền sở hữu bus",
      "Loại bỏ ACK"
    ],
    "c": 2,
    "e": "STOP sẽ giải phóng bus cho master khác.",
    "p": 16,
    "img": ""
  },
  {
    "id": "P55",
    "h": 3,
    "q": "DS1307 tối đa 100 kHz và cảm biến 400 kHz dùng chung một tốc độ SCL. Chọn cao nhất?",
    "a": [
      "400 kHz",
      "100 kHz",
      "1 MHz",
      "200 kHz"
    ],
    "c": 1,
    "e": "Tôn trọng giới hạn thiết bị chậm nhất.",
    "p": 16,
    "img": ""
  },
  {
    "id": "P56",
    "h": 3,
    "q": "Sau reset slave giữ SDA thấp, SCL vẫn có thể lên cao. Thao tác khôi phục thường dùng?",
    "a": [
      "Ép SDA lên bằng push-pull",
      "Tối đa 9 xung SCL, khi SDA nhả tạo STOP rồi khởi tạo lại",
      "Tắt pull-up",
      "Gửi parity"
    ],
    "c": 1,
    "e": "Xung clock cho slave hoàn tất byte còn dở. Nếu vẫn kẹt cần xử lý riêng.",
    "p": 16,
    "img": ""
  },
  {
    "id": "P57",
    "h": 3,
    "q": "UART không đảo mức, Start là gì?",
    "a": [
      "Logic 1",
      "Hi-Z",
      "Logic 0",
      "Bit parity"
    ],
    "c": 2,
    "e": "Đường nghỉ mức 1, Start kéo xuống 0.",
    "p": 16,
    "img": ""
  },
  {
    "id": "P58",
    "h": 3,
    "q": "Đường SPI từ slave về master?",
    "a": [
      "MOSI",
      "CS",
      "MISO",
      "SCLK"
    ],
    "c": 2,
    "e": "Master In Slave Out.",
    "p": 16,
    "img": ""
  },
  {
    "id": "P59",
    "h": 3,
    "q": "Vì sao I²C cần pull-up?",
    "a": [
      "Open-drain chỉ kéo thấp hoặc nhả",
      "Để đổi địa chỉ",
      "Để chọn parity",
      "Để tăng số bit"
    ],
    "c": 0,
    "e": "Điện trở tạo mức cao khi không thiết bị nào kéo xuống.",
    "p": 17,
    "img": ""
  },
  {
    "id": "P60",
    "h": 3,
    "q": "UART gửi ký tự '5' = 0x35 theo 8N1. Chuỗi Start / data / Stop?",
    "a": [
      "0 / 00110101 / 1",
      "1 / 10101100 / 0",
      "0 / 10101100 / 1",
      "0 / 10101000 / 1"
    ],
    "c": 2,
    "e": "0x35 = 00110101₂. Gửi bit thấp trước.",
    "p": 17,
    "img": ""
  },
  {
    "id": "P61",
    "h": 3,
    "q": "19200 baud 8E1. Thời gian mỗi khung và số byte trọn vẹn tối đa trong 1 s?",
    "a": [
      "520,8 µs và 1920",
      "625 µs và 1600",
      "572,9 µs và 1745",
      "1041,7 µs và 960"
    ],
    "c": 2,
    "e": "11 bit / 19200, lấy phần nguyên của 19200/11.",
    "p": 17,
    "img": ""
  },
  {
    "id": "P62",
    "h": 3,
    "q": "Cần truyền liên tục một file log 2048 byte trong tối đa 200 ms với định dạng 8N1 . Tìm baud rate chuẩn thấp nhất đáp ứng yêu cầu.",
    "a": [
      "115200",
      "57600",
      "38400",
      "230400"
    ],
    "c": 0,
    "e": "2048 × 10 / 0,2 = 102400 baud. Chọn mức thấp nhất đủ nhanh.",
    "p": 17,
    "img": ""
  },
  {
    "id": "P63",
    "h": 3,
    "q": "Đường truyền dùng parity LẺ. Tìm cặp byte dữ liệu và bit parity nhận được làm bên nhận bật cờ lỗi PE .",
    "a": [
      "0x5A và 0",
      "0x5A và 1",
      "0x5B và 0",
      "0x00 và 1"
    ],
    "c": 0,
    "e": "0x5A có 4 bit 1. Thêm 0 vẫn chẵn nên vi phạm parity lẻ.",
    "p": 17,
    "img": ""
  },
  {
    "id": "P64",
    "h": 3,
    "q": "USART2 STM32F103, 36 MHz, oversampling 16, 9600 baud. BRR?",
    "a": [
      "0x0753",
      "0x0EA6",
      "0x1D4C",
      "0x0EA0"
    ],
    "c": 1,
    "e": "36 MHz / 9600 = 3750 = 0xEA6.",
    "p": 18,
    "img": ""
  },
  {
    "id": "P65",
    "h": 3,
    "q": "Thạch anh thực 12 MHz, cấu hình 8 MHz cho 9600 baud, giữ nguyên bộ chia. Baud thực?",
    "a": [
      "14400",
      "9600",
      "6400",
      "19200"
    ],
    "c": 0,
    "e": "Clock tăng 12/8 lần nên baud tăng cùng tỷ lệ.",
    "p": 18,
    "img": ""
  },
  {
    "id": "P66",
    "h": 3,
    "q": "Liên kết 9600 baud, 8N1 nhận dữ liệu bằng ngắt mỗi byte một ngắt, ISR nhận chạy mất 1.5 ms. Xác định rủi ro.",
    "a": [
      "Tự động giảm baud",
      "Chắc chắn lỗi parity",
      "Có nguy cơ overrun",
      "Không có rủi ro"
    ],
    "c": 2,
    "e": "Byte mới mỗi 1,042 ms, ISR 1,5 ms không theo kịp luồng liên tục nếu không có cơ chế bù.",
    "p": 18,
    "img": ""
  },
  {
    "id": "P67",
    "h": 3,
    "q": "SPI nghỉ HIGH, lấy mẫu cạnh xuống. Mode?",
    "a": [
      "2",
      "0",
      "1",
      "3"
    ],
    "c": 0,
    "e": "CPOL=1, lấy cạnh đầu nên CPHA=0.",
    "p": 19,
    "img": ""
  },
  {
    "id": "P68",
    "h": 3,
    "q": "SPI1 PCLK 72 MHz, slave tối đa 5 MHz. Bộ chia nhanh nhất hợp lệ?",
    "a": [
      "8",
      "16",
      "32",
      "64"
    ],
    "c": 1,
    "e": "72/16 = 4,5 MHz. Chia 8 vượt giới hạn.",
    "p": 19,
    "img": ""
  },
  {
    "id": "P69",
    "h": 3,
    "q": "SPI song công, 5 slave mỗi thiết bị một CS. Số dây tín hiệu?",
    "a": [
      "5",
      "7",
      "15",
      "8"
    ],
    "c": 3,
    "e": "3 dây chung và 5 CS.",
    "p": 19,
    "img": ""
  },
  {
    "id": "P70",
    "h": 3,
    "q": "SPI chạy với fSCLK = 2.25 MHz, truyền liên tục không nghỉ. Tính số byte tối đa truyền được trong 1 ms.",
    "a": [
      "282",
      "2250",
      "281",
      "280"
    ],
    "c": 2,
    "e": "2250 xung / 8 = 281 byte trọn vẹn.",
    "p": 19,
    "img": ""
  },
  {
    "id": "P71",
    "h": 3,
    "q": "SPI gửi [READ_CMD, ADDR, 0xFF, 0xFF]. Dữ liệu chỉ về sau địa chỉ. Lấy hai byte nào?",
    "a": [
      "rx[0], rx[1]",
      "rx[2], rx[3]",
      "rx[1], rx[2]",
      "rx[0], rx[3]"
    ],
    "c": 1,
    "e": "Hai byte giả cuối tạo 16 xung đọc.",
    "p": 19,
    "img": ""
  },
  {
    "id": "P72",
    "h": 3,
    "q": "Ba thanh ghi dịch 8 bit nối daisy-chain MOSI → slave 1 → slave 2 → slave 3 dùng chung một CS. Master gửi P, Q, R với P trước. Tìm byte slave 3 giữ khi CS lên.",
    "a": [
      "P",
      "Q",
      "R",
      "Không giữ byte nào"
    ],
    "c": 0,
    "e": "Byte gửi trước bị đẩy qua hai thanh ghi đầu tới slave 3.",
    "p": 20,
    "img": ""
  },
  {
    "id": "P73",
    "h": 3,
    "q": "MCU dùng bộ giải mã 3-sang-8 74HC138 tạo 8 đường CS từ A2 A1 A0 = 0 1 1 . Tìm slave được chọn.",
    "a": [
      "Y3 HIGH",
      "Y3 LOW",
      "Y6 LOW",
      "Y2 LOW"
    ],
    "c": 1,
    "e": "011₂ = 3, ngõ chọn tích cực thấp khi decoder được enable.",
    "p": 20,
    "img": ""
  },
  {
    "id": "P74",
    "h": 3,
    "q": "Slave gửi 0x03 LSB trước, master hiểu MSB trước. Nhận gì?",
    "a": [
      "0x03",
      "0x30",
      "0xC0",
      "0xFC"
    ],
    "c": 2,
    "e": "Đọc ngược thứ tự 00000011 thành 11000000.",
    "p": 20,
    "img": ""
  },
  {
    "id": "P75",
    "h": 3,
    "q": "Một ADC SPI 16 bit cần cung cấp 250 000 mẫu mỗi giây, mỗi mẫu 16 xung clock, không nghỉ. Tìm tần số SCLK tối thiểu.",
    "a": [
      "2 MHz",
      "4 MHz",
      "8 MHz",
      "250 kHz"
    ],
    "c": 1,
    "e": "250000 × 16 = 4 triệu xung/s.",
    "p": 20,
    "img": ""
  },
  {
    "id": "P76",
    "h": 3,
    "q": "I²C địa chỉ 7 bit 0x3C. Byte ghi, byte đọc và tham số địa chỉ STM32 HAL?",
    "a": [
      "0x3C, 0x3D, 0x3C",
      "0x79, 0x78, 0x79",
      "0x78, 0x79, 0x78",
      "0x78, 0x79, 0x3C"
    ],
    "c": 2,
    "e": "Dịch trái 1 bit, HAL tự xử lý bit R/W.",
    "p": 20,
    "img": ""
  },
  {
    "id": "P77",
    "h": 3,
    "q": "24C02 có tiền tố 1010, A2 A1 A0 = 011. Địa chỉ 7 bit?",
    "a": [
      "0x50",
      "0xA6",
      "0x53",
      "0xA7"
    ],
    "c": 2,
    "e": "1010011₂ = 0x53. 0xA6 là byte ghi.",
    "p": 21,
    "img": ""
  },
  {
    "id": "P78",
    "h": 3,
    "q": "Ở 400 kHz, master đọc 4 thanh ghi liên tiếp: addr+W , số thanh ghi, START lặp, addr+R , rồi 4 byte dữ liệu. Bỏ qua START/STOP, tính thời gian giao dịch.",
    "a": [
      "157,5 µs",
      "140 µs",
      "90 µs",
      "180 µs"
    ],
    "c": 0,
    "e": "7 byte × 9 xung / 400 kHz.",
    "p": 21,
    "img": ""
  },
  {
    "id": "P79",
    "h": 3,
    "q": "I²C 3,3 V, VOL=0,4 V, IOL=3 mA, tr=1000 ns, C=150 pF. Khoảng R kéo lên?",
    "a": [
      "0,1–0,9 kΩ",
      "9,7–78,7 kΩ",
      "1–100 kΩ",
      "0,97–7,87 kΩ"
    ],
    "c": 3,
    "e": "Rmin = 2,9/0,003. Rmax = tr/(0,8473 × C).",
    "p": 21,
    "img": ""
  },
  {
    "id": "P80",
    "h": 3,
    "q": "Master A gửi 0x48, B gửi 0x4C cùng lúc. Ai thua phân xử?",
    "a": [
      "A ở bit A2",
      "Cả hai",
      "B ở bit A2",
      "B ở bit A0"
    ],
    "c": 2,
    "e": "Tại A2, B gửi 1 nhưng đọc 0 do A đang kéo thấp.",
    "p": 21,
    "img": ""
  },
  {
    "id": "P81",
    "h": 3,
    "q": "HAL_I2C_Mem_Read nhận 0x50 thay vì 0x50 dịch trái. Chỉ có EEPROM địa chỉ 7 bit 0x50. Kết quả?",
    "a": [
      "Gọi 0x28 nên NACK",
      "Đúng 0x50",
      "Gọi 0x51",
      "Gọi địa chỉ 7 bit 0xA0"
    ],
    "c": 0,
    "e": "HAL cần địa chỉ đã dịch. 0x50 >> 1 = 0x28.",
    "p": 22,
    "img": ""
  },
  {
    "id": "P82",
    "h": 3,
    "q": "Byte đọc I²C của địa chỉ 7 bit 0x48?",
    "a": [
      "0x91",
      "0x90",
      "0x48",
      "0x49"
    ],
    "c": 0,
    "e": "0x48 × 2 + 1 = 0x91.",
    "p": 22,
    "img": ""
  },
  {
    "id": "P83",
    "h": 4,
    "q": "Trong M=(S,I,δ,s₀,O), δ là gì?",
    "a": [
      "Tập đầu ra",
      "Trạng thái đầu",
      "Chu kỳ timer",
      "Hàm chuyển S × I → S"
    ],
    "c": 3,
    "e": "Trạng thái hiện tại và đầu vào quyết định trạng thái kế tiếp.",
    "p": 24,
    "img": ""
  },
  {
    "id": "P84",
    "h": 4,
    "q": "Vì sao đặt setTimer(0,3000) trong nhánh ON → OFF?",
    "a": [
      "Chỉ nạp 3 s khi vào OFF",
      "Để kéo dài ON",
      "Để tăng clock",
      "Để xóa mọi nút"
    ],
    "c": 0,
    "e": "Nạp một lần trên đường chuyển để timer đếm được.",
    "p": 24,
    "img": ""
  },
  {
    "id": "P85",
    "h": 4,
    "q": "Đảo LED bằng HAL_Delay 2 s và 3 s gây gì khi thêm nút và UART trong main?",
    "a": [
      "Luôn vô hiệu mọi ngắt",
      "Chậm xử lý các việc khác trong main",
      "Tự tăng baud",
      "Tăng độ phân giải"
    ],
    "c": 1,
    "e": "Chờ chặn làm các hàm khác trong vòng lặp không được gọi kịp.",
    "p": 24,
    "img": ""
  },
  {
    "id": "P86",
    "h": 4,
    "q": "Nhánh default trong switch FSM nên làm gì khi status sai?",
    "a": [
      "Luôn bỏ qua",
      "Tắt vĩnh viễn timer",
      "Gán ngẫu nhiên",
      "Đưa về trạng thái khởi tạo an toàn"
    ],
    "c": 3,
    "e": "Cần đường phục hồi từ trạng thái không hợp lệ.",
    "p": 24,
    "img": ""
  },
  {
    "id": "P87",
    "h": 4,
    "q": "Mỗi lượt ON đều setTimer(0,2000) ngay trước khi xét cờ. Main chạy rất nhanh. Hậu quả?",
    "a": [
      "Kẹt ON",
      "Tắt sau 2 s",
      "Đảo mỗi tick",
      "Tắt ngay"
    ],
    "c": 0,
    "e": "Mỗi lượt nạp lại bộ đếm và xóa cờ trước khi kiểm tra.",
    "p": 24,
    "img": ""
  },
  {
    "id": "P88",
    "h": 4,
    "q": "A hết timer1 sang B. B cần 2 s cùng timer nhưng không nạp lại và cờ vẫn bằng 1. Hậu quả?",
    "a": [
      "B tự chờ 2 s",
      "B thoát ngay khi xét cờ",
      "B tự chờ 1 s",
      "CPU reset"
    ],
    "c": 1,
    "e": "Cờ hết giờ của A vẫn còn hiệu lực.",
    "p": 24,
    "img": ""
  },
  {
    "id": "P89",
    "h": 4,
    "q": "Case ON thiếu break trước OFF. C có thể làm gì?",
    "a": [
      "Luôn thoát switch",
      "Đợi lần gọi kế",
      "Chạy tiếp mã OFF trong cùng lượt",
      "Tự gán status=OFF"
    ],
    "c": 2,
    "e": "Fall-through thực thi mã liền sau mà không kiểm tra lại switch.",
    "p": 24,
    "img": ""
  },
  {
    "id": "P90",
    "h": 4,
    "q": "Vì sao lọc htim->Instance trong callback?",
    "a": [
      "Để tăng độ rộng timer",
      "Tránh đếm tick từ timer khác",
      "Đổi điện áp chân",
      "Để cấp phát bộ nhớ"
    ],
    "c": 1,
    "e": "Nhiều timer có thể gọi chung callback.",
    "p": 24,
    "img": ""
  },
  {
    "id": "P91",
    "h": 4,
    "q": "Hai FSM chạy lần lượt trong while(1) trên một lõi. Vì sao cả hai cùng tiến triển?",
    "a": [
      "Mỗi FSM có một CPU riêng",
      "switch tạo thread",
      "HAL_Delay điều phối tự động",
      "Mỗi hàm chạy ngắn rồi trả về"
    ],
    "c": 3,
    "e": "Các bước ngắn được xen kẽ qua các lượt main.",
    "p": 25,
    "img": ""
  },
  {
    "id": "P92",
    "h": 4,
    "q": "Trong switch(status), status lưu gì?",
    "a": [
      "Thời gian còn lại",
      "Số lần nhấn",
      "Tần số CPU",
      "Trạng thái hiện tại"
    ],
    "c": 3,
    "e": "Giá trị status chọn case thực thi.",
    "p": 25,
    "img": ""
  },
  {
    "id": "P93",
    "h": 4,
    "q": "Cả hai trạng thái đổi qua lại khi button1_flag=1, quên xóa cờ. Hậu quả?",
    "a": [
      "Chỉ đổi một lần",
      "Bỏ qua mọi lần nhấn",
      "Đổi liên tục qua mỗi lượt xét",
      "Tự chống dội"
    ],
    "c": 2,
    "e": "Cờ vẫn đúng khi vào trạng thái tiếp theo.",
    "p": 25,
    "img": ""
  },
  {
    "id": "P94",
    "h": 4,
    "q": "TICK 5 ms, setTimer(2,1500). counter[2] ban đầu?",
    "a": [
      "300",
      "1500",
      "7500",
      "30"
    ],
    "c": 0,
    "e": "1500 / 5 = 300 tick.",
    "p": 25,
    "img": ""
  },
  {
    "id": "P95",
    "h": 4,
    "q": "TICK 10 ms, setTimer1(25) tại biên tick, chia nguyên. Chờ bao lâu?",
    "a": [
      "20 ms",
      "25 ms",
      "30 ms",
      "2 ms"
    ],
    "c": 0,
    "e": "25/10 lấy phần nguyên là 2.",
    "p": 25,
    "img": ""
  },
  {
    "id": "P96",
    "h": 4,
    "q": "FSM-1 · S0 đảo LED mỗi 500 ms (T1), nhấn nút sang S1. S1 đảo mỗi 100 ms (T2), về S0 khi nhấn hoặc hết 3000 ms (T3).\n\nKhi nhấn ở S0 để vào S1, cần làm gì?",
    "a": [
      "S1, xóa nút, nạp T2=100 và T3=3000",
      "S1, chỉ nạp T3",
      "S1, chỉ nạp T1",
      "S0, xóa nút"
    ],
    "c": 0,
    "e": "Chuẩn bị cả hai mốc của trạng thái đích và tiêu thụ sự kiện.",
    "p": 25,
    "img": ""
  },
  {
    "id": "P97",
    "h": 4,
    "q": "FSM-1 · S0 đảo LED mỗi 500 ms (T1), nhấn nút sang S1. S1 đảo mỗi 100 ms (T2), về S0 khi nhấn hoặc hết 3000 ms (T3).\n\nT2 hết trong S1, chưa có sự kiện khác. Làm gì?",
    "a": [
      "Đảo và nạp lại cả T3",
      "Đảo LED và nạp T2=100",
      "Về S0",
      "Chỉ nạp T3"
    ],
    "c": 1,
    "e": "Tự lặp không được dời hạn thoát.",
    "p": 26,
    "img": ""
  },
  {
    "id": "P98",
    "h": 4,
    "q": "FSM-1 · S0 đảo LED mỗi 500 ms (T1), nhấn nút sang S1. S1 đảo mỗi 100 ms (T2), về S0 khi nhấn hoặc hết 3000 ms (T3).\n\nNhấn nút trong S1 để về S0. Cần gì?",
    "a": [
      "S0, giữ cờ nút",
      "S1, nạp T2",
      "S0, xóa nút, nạp T1=500",
      "S0, chỉ nạp T3"
    ],
    "c": 2,
    "e": "T1 phục vụ trạng thái 0. Cờ nút cũ có thể làm quay lại 1.",
    "p": 26,
    "img": ""
  },
  {
    "id": "P99",
    "h": 4,
    "q": "FSM-1 · S0 đảo LED mỗi 500 ms (T1), nhấn nút sang S1. S1 đảo mỗi 100 ms (T2), về S0 khi nhấn hoặc hết 3000 ms (T3).\n\nTừ S0 lần lượt nút, T2, T1, nút, T3, nút, T2. Bỏ qua sự kiện không hợp lệ. Kết quả?",
    "a": [
      "S0, vào S1 một lần",
      "S1, vào S1 ba lần",
      "S0, vào S1 hai lần",
      "S1, vào S1 hai lần"
    ],
    "c": 3,
    "e": "Ba lần nhấn tạo 0→1→0→1. T3 xuất hiện lúc ở 0.",
    "p": 26,
    "img": ""
  },
  {
    "id": "P100",
    "h": 4,
    "q": "FSM-1 · S0 đảo LED mỗi 500 ms (T1), nhấn nút sang S1. S1 đảo mỗi 100 ms (T2), về S0 khi nhấn hoặc hết 3000 ms (T3).\n\nTừ S0 tại 0, chỉ nhấn ở 1250 ms. Đảo LED bao lần đến hết 2000 ms?",
    "a": [
      "7",
      "8",
      "10",
      "9"
    ],
    "c": 3,
    "e": "Ở 0 đảo lúc 500, 1000. Ở 1 đảo từ 1350 đến 1950 mỗi 100 ms, thêm 7 lần.",
    "p": 26,
    "img": ""
  },
  {
    "id": "P101",
    "h": 4,
    "q": "FSM-1 · S0 đảo LED mỗi 500 ms (T1), nhấn nút sang S1. S1 đảo mỗi 100 ms (T2), về S0 khi nhấn hoặc hết 3000 ms (T3).\n\nTừ S0, nhấn duy nhất ở 1250 ms. Quay lại S0 khi nào?",
    "a": [
      "3000 ms",
      "3250 ms",
      "4500 ms",
      "4250 ms"
    ],
    "c": 3,
    "e": "T3 bắt đầu khi vào S1. 1250 + 3000 = 4250.",
    "p": 27,
    "img": ""
  },
  {
    "id": "P102",
    "h": 4,
    "q": "Chế độ cảnh báo là một trạng thái FSM trong đó buzzer kêu mỗi 200 ms, LED nháy mỗi 700 ms và thoát sau 5 s hoặc khi nhấn nút 2. Trạng thái này phải dùng bao nhiêu software timer?",
    "a": [
      "1",
      "2",
      "4",
      "3"
    ],
    "c": 3,
    "e": "Hai mốc lặp và một mốc thoát độc lập. Nút là cờ.",
    "p": 27,
    "img": ""
  },
  {
    "id": "P103",
    "h": 4,
    "q": "FSM đèn giao thông ĐỎ 5 s → XANH 3 s → VÀNG 2 s, bắt đầu ĐỎ tại t = 0. Tìm màu đèn đang sáng tại t = 17.5 s.",
    "a": [
      "Đỏ",
      "Vàng",
      "Xanh",
      "Tắt"
    ],
    "c": 2,
    "e": "17,5 mod 10 = 7,5 thuộc đoạn xanh [5,8).",
    "p": 27,
    "img": ""
  },
  {
    "id": "P104",
    "h": 4,
    "q": "Đỏ 5 s, xanh 3 s, vàng 2 s từ t=0. Pha vàng thứ hai bắt đầu khi nào?",
    "a": [
      "8 s",
      "15 s",
      "20 s",
      "18 s"
    ],
    "c": 3,
    "e": "Lần đầu tại 8, chu kỳ 10 s.",
    "p": 27,
    "img": ""
  },
  {
    "id": "P105",
    "h": 4,
    "q": "S1 dùng T2 trong 2 s, hết sang S2 dùng T2 trong 4 s hoặc thoát khi có nút mới. Không có cờ nút cũ. Khi vào S2 làm gì?",
    "a": [
      "status=2; setTimer2(4000);",
      "status=2; setTimer2(2000);",
      "status=2;",
      "status=1; setTimer2(4000);"
    ],
    "c": 0,
    "e": "Nạp thời gian của trạng thái đích.",
    "p": 28,
    "img": ""
  },
  {
    "id": "P106",
    "h": 4,
    "q": "Ngắt 10 ms, counter=duration/10 chia nguyên. Đặt 255 ms tại biên tick, cờ bật sau bao lâu?",
    "a": [
      "255 ms",
      "250 ms",
      "260 ms",
      "25 ms"
    ],
    "c": 1,
    "e": "25 tick × 10 ms.",
    "p": 28,
    "img": ""
  },
  {
    "id": "P107",
    "h": 5,
    "q": "Vì sao dùng RunMe++ thay cho RunMe=1?",
    "a": [
      "Đếm các lượt đến hạn chưa chạy",
      "Giảm Period",
      "Xóa task",
      "Tránh mọi tràn số"
    ],
    "c": 0,
    "e": "Cờ đơn gộp nhiều lượt. Bộ đếm giữ số lượt nếu chưa tràn.",
    "p": 30,
    "img": ""
  },
  {
    "id": "P108",
    "h": 5,
    "q": "Vì sao xóa task theo TaskID?",
    "a": [
      "Vị trí thay đổi sau chèn hoặc xóa",
      "ID luôn nhỏ hơn chỉ số",
      "Không có mảng trong C",
      "Để đổi chu kỳ"
    ],
    "c": 0,
    "e": "Chỉ số cũ có thể trỏ sang task khác.",
    "p": 30,
    "img": ""
  },
  {
    "id": "P109",
    "h": 5,
    "q": "Tại sao Dispatch O(1) dùng while khi đầu sẵn sàng?",
    "a": [
      "Để giảm mọi node",
      "Xử lý hết task cùng hạn",
      "Để đảo thứ tự",
      "Để reset timer"
    ],
    "c": 1,
    "e": "Nhiều node có delta 0 liên tiếp cần chạy trong cùng tick.",
    "p": 30,
    "img": ""
  },
  {
    "id": "P110",
    "h": 5,
    "q": "Trong Dispatch, cần khóa ngắt ở phần nào?",
    "a": [
      "Cập nhật bản ghi dùng chung",
      "Suốt hàm task",
      "Suốt main",
      "Chỉ lúc in log"
    ],
    "c": 0,
    "e": "Bảo vệ dữ liệu chung, giữ vùng khóa ngắn để không chặn tick.",
    "p": 31,
    "img": ""
  },
  {
    "id": "P111",
    "h": 5,
    "q": "Chuyển sang delta list, thao tác nào đảm bảo O(1) theo mô hình đề?",
    "a": [
      "Update mỗi tick",
      "Tìm ID bất kỳ",
      "Chèn có thứ tự",
      "Chạy mọi task cùng hạn"
    ],
    "c": 0,
    "e": "Chỉ kiểm tra đầu. Chèn và tìm có thể phải duyệt N node.",
    "p": 31,
    "img": ""
  },
  {
    "id": "P112",
    "h": 5,
    "q": "Tick 1 ms, task đôi khi mất 3 ms. Vì sao nên chạy task trong main?",
    "a": [
      "Để task chỉ mất 1 ms",
      "Để ISR tick có thể tiếp tục cập nhật",
      "Để loại bỏ mọi trễ",
      "Để khỏi dùng timer"
    ],
    "c": 1,
    "e": "ISR dài có thể chặn tick sau. Các task main khác vẫn có thể phải đợi.",
    "p": 31,
    "img": ""
  },
  {
    "id": "P113",
    "h": 5,
    "q": "SCH_Update đặt ở đâu trong mô hình chuẩn?",
    "a": [
      "ISR timer mỗi tick",
      "Chỉ khi khởi tạo",
      "Trong từng task LED",
      "Chỉ khi nhấn nút"
    ],
    "c": 0,
    "e": "Update cần nhịp đều, Dispatch ở main.",
    "p": 31,
    "img": ""
  },
  {
    "id": "P114",
    "h": 5,
    "q": "Bộ lập lịch O(N ) tại t = 0 thêm theo thứ tự A(2, 3) , B(1, 4) , C(5, 0) , D(3, 5) . Trong [0, 12], ở những tick nào bộ điều phối không chạy task nào?",
    "a": [
      "0,4,5,7,10,12",
      "4,6,7,8,10",
      "0,3,6,9,12",
      "0,4,6,7,10,12"
    ],
    "c": 3,
    "e": "Hợp các tick có task là 1,2,3,5,8,9,11. Lấy phần bù.",
    "p": 31,
    "img": ""
  },
  {
    "id": "P115",
    "h": 5,
    "q": "A(2,3), B(1,4), C(5,0), D(3,5) thêm lúc 0. Trong [0,12], C đã xóa, Delay A=1, B=3, D=3. Tìm t.",
    "a": [
      "10",
      "6",
      "7",
      "12"
    ],
    "c": 0,
    "e": "Hạn kế là 11,13,13. Trừ từng Delay đều được 10.",
    "p": 31,
    "img": ""
  },
  {
    "id": "P116",
    "h": 5,
    "q": "D chạy đầu ở tick 3. Trong các lựa chọn, Period nào cho đúng 3 lần trong [0,20]?",
    "a": [
      "8",
      "5",
      "9",
      "10"
    ],
    "c": 0,
    "e": "3,11,19. P=6 hoặc 7 cũng thỏa nếu không giới hạn lựa chọn.",
    "p": 32,
    "img": ""
  },
  {
    "id": "P117",
    "h": 5,
    "q": "Add(E,0,4) với quy ước D=0 đánh dấu chạy ngay rồi nạp P. RunMe và Delay sau Add?",
    "a": [
      "0 và 0",
      "1 và 4",
      "1 và 0",
      "0 và 4"
    ],
    "c": 1,
    "e": "Task đã sẵn sàng một lượt và hạn kế sau 4 tick.",
    "p": 32,
    "img": ""
  },
  {
    "id": "P118",
    "h": 5,
    "q": "E(0,4), F(3,5), G(6,0), E chạy từ 0. Trong [0,40] E và F trùng mấy lần?",
    "a": [
      "2",
      "1",
      "3",
      "4"
    ],
    "c": 0,
    "e": "Các tick 8 và 28, lặp theo BCNN(4,5)=20.",
    "p": 32,
    "img": ""
  },
  {
    "id": "P119",
    "h": 5,
    "q": "Bộ lập lịch O(N ) dùng mảng cố định, Add dùng ô trống đầu tiên. Tại t = 0 thêm vào ô 0, 1, 2 lần lượt K(2, 0) , L(1, 3) , M(4, 2) . Ngay sau t = 3 thêm N(4, 4) . Tìm các task chạy tại t = 7 và thứ tự chạy.",
    "a": [
      "L rồi N",
      "N rồi L",
      "M rồi N",
      "Chỉ L"
    ],
    "c": 1,
    "e": "K bị xóa ở 2. N chiếm ô 0 và hẹn 3+4=7. L ở ô 1 chạy tại 1,4,7.",
    "p": 32,
    "img": ""
  },
  {
    "id": "P120",
    "h": 5,
    "q": "B(1) → A(2) → C(0) → D(2) là danh sách delta ở 0. C(0) nghĩa là gì?",
    "a": [
      "C chạy tại 0",
      "C bị xóa",
      "C chắc chắn one-shot",
      "C chạy ngay sau A ở tick 3"
    ],
    "c": 3,
    "e": "Hạn C = 1+2+0 = 3. Delta không phải Period.",
    "p": 33,
    "img": ""
  },
  {
    "id": "P121",
    "h": 5,
    "q": "Thêm A(3,4), B(1,0), C(3,2), D(5,5) theo FIFO delta. Sau tick 3 còn gì?",
    "a": [
      "C(2) → D(0) → A(2)",
      "D(5) → C(5) → A(7)",
      "B(1) → A(2) → C(0)",
      "D(2) → C(0) → A(2)"
    ],
    "c": 3,
    "e": "B đã xóa. D hẹn 5 trước C vừa được chèn lại cho 5. A hẹn 7.",
    "p": 33,
    "img": ""
  },
  {
    "id": "P122",
    "h": 5,
    "q": "A(3,4), B(1,0), C(3,2), D(5,5) thêm theo thứ tự này, delta FIFO. Chuỗi chạy [0,8]?",
    "a": [
      "B A C C D C A",
      "B A C D C A C",
      "B C A D C A C",
      "B A C D A C"
    ],
    "c": 1,
    "e": "Tick 1 B, 3 A C, 5 D C, 7 A C. Cùng hạn xét thứ tự chèn lại.",
    "p": 33,
    "img": ""
  },
  {
    "id": "P123",
    "h": 5,
    "q": "Sau khi xử lý xong tick t = 4, danh sách O(1) là D(1) → C(0) → A(2) . Task D bị xóa bằng SCH_Delete_Task() . Tìm danh sách sau khi xóa.",
    "a": [
      "C(0) → A(2)",
      "C(1) → A(3)",
      "C(1) → A(2)",
      "A(2) → C(0)"
    ],
    "c": 2,
    "e": "Chuyển delta 1 của D cho C. A giữ delta 2.",
    "p": 33,
    "img": ""
  },
  {
    "id": "P124",
    "h": 5,
    "q": "Cùng danh sách O(1) sau tick t = 4 là D(1) → C(0) → A(2) . Ngay sau tick này thêm task J(DELAY = 3, PERIOD = 3) . Tìm danh sách sau khi chèn.",
    "a": [
      "D1 C0 J2 A0",
      "J3 D1 C0 A2",
      "D1 C0 A2 J3",
      "D1 C0 A2 J0"
    ],
    "c": 3,
    "e": "J hẹn 7 trùng A, chèn sau A nên delta 0.",
    "p": 34,
    "img": ""
  },
  {
    "id": "P125",
    "h": 5,
    "q": "Trong bộ lập lịch O(1), ngay sau khi xử lý xong tick t = 20, danh sách là P(2) → Q(0) → R(3) → S(x) . Biết S đến hạn tại t = 26, tìm x.",
    "a": [
      "2",
      "1",
      "3",
      "6"
    ],
    "c": 1,
    "e": "20 + 2 + 0 + 3 + x = 26.",
    "p": 34,
    "img": ""
  },
  {
    "id": "P126",
    "h": 5,
    "q": "Sinh viên viết SCH_Update() theo lỗi slide gốc: if (Delay == 0) { RunMe++; Delay = Period; } else { Delay--; } . Một task có DELAY = 4, PERIOD = 4 thực tế chạy cách nhau bao nhiêu tick?",
    "a": [
      "4 tick",
      "5 tick",
      "3 tick",
      "8 tick"
    ],
    "c": 1,
    "e": "Giảm 4 lần mới về 0, đến lần thứ 5 mới kiểm tra thấy 0.",
    "p": 34,
    "img": ""
  },
  {
    "id": "P127",
    "h": 5,
    "q": "Bộ lập lịch O(N ) có SCH_MAX_TASKS = 25 và tick 1 ms, chỉ dùng 3 task. Tính số lần kiểm tra ô trong ISR mỗi giây của O(N ) và O(1).",
    "a": [
      "3000 và 1000",
      "25000 và 3000",
      "25000 và 1000",
      "1000 và 1000"
    ],
    "c": 2,
    "e": "Bản quét đủ 25 ô × 1000 tick/s. Delta chỉ xét đầu.",
    "p": 34,
    "img": ""
  },
  {
    "id": "P128",
    "h": 5,
    "q": "Mảng A(2,4), B(1,3), C(5,0). Trong [0,10] tổng số lần và thứ tự ở 10?",
    "a": [
      "8, B rồi A",
      "8, A rồi B",
      "7, A rồi B",
      "9, chỉ B"
    ],
    "c": 1,
    "e": "A chạy 2,6,10. B chạy 1,4,7,10. C chạy 5. Tổng 8 lượt.",
    "p": 35,
    "img": ""
  },
  {
    "id": "P129",
    "h": 5,
    "q": "Delta FIFO thêm A(4,4), B(2,0), C(4,6), D(7,7). Danh sách ban đầu?",
    "a": [
      "B2 A2 C0 D3",
      "B2 C2 A0 D3",
      "A4 B2 C4 D7",
      "B2 A4 C4 D7"
    ],
    "c": 0,
    "e": "Sắp hạn 2,4,4,7 rồi lấy hiệu. A chèn trước C.",
    "p": 35,
    "img": ""
  },
  {
    "id": "P130",
    "h": 6,
    "q": "T2 nạp 400 ms một lần, hết giờ gọi B rồi chỉ xóa cờ. B chạy thế nào?",
    "a": [
      "Một lần sau 400 ms",
      "Mỗi 400 ms",
      "Mỗi tick",
      "Không bao giờ"
    ],
    "c": 0,
    "e": "Không nạp lại nên bộ đếm vẫn ở 0.",
    "p": 37,
    "img": ""
  },
  {
    "id": "P131",
    "h": 6,
    "q": "SCH_Add_Task trả NO_TASK_ID=0 do hết ô. Làm gì?",
    "a": [
      "Kiểm tra lỗi vì chưa thêm được",
      "Coi là task đầu",
      "Chạy task vô hạn",
      "Tăng tick tự động"
    ],
    "c": 0,
    "e": "Phải kiểm tra giá trị trả về trước khi dùng ID.",
    "p": 37,
    "img": ""
  },
  {
    "id": "P132",
    "h": 6,
    "q": "Vì sao gọi SCH_Init trước khởi động timer ngắt?",
    "a": [
      "Để thay clock CPU",
      "Để cấp nguồn LED",
      "Tránh Update trên dữ liệu chưa khởi tạo",
      "Để tắt Dispatch"
    ],
    "c": 2,
    "e": "Ngắt có thể đến ngay khi timer được bật.",
    "p": 37,
    "img": ""
  },
  {
    "id": "P133",
    "h": 6,
    "q": "TIM2 tạo tick, TIM3 PWM cũng ngắt. Không lọc Instance trước Update gây gì?",
    "a": [
      "Task chậm gấp đôi",
      "Không ảnh hưởng",
      "TIM2 tự dừng",
      "Đếm thừa tick, task chạy sớm"
    ],
    "c": 3,
    "e": "Cả hai timer cùng gọi callback.",
    "p": 37,
    "img": ""
  },
  {
    "id": "P134",
    "h": 6,
    "q": "Task 100 ms có HAL_Delay(50), các task khác chu kỳ 10 ms. Điều gì xảy ra?",
    "a": [
      "Task khác trong main có thể trễ khoảng 50 ms",
      "Mọi task vẫn đúng hạn",
      "Tick tự thành 100 ms",
      "Timer phần cứng bị xóa"
    ],
    "c": 0,
    "e": "Scheduler hợp tác không giành lại CPU từ task đang chờ.",
    "p": 37,
    "img": ""
  },
  {
    "id": "P135",
    "h": 6,
    "q": "UART 9600 8N1 liên tục, task đọc một byte mỗi 10 ms, không FIFO. Rủi ro?",
    "a": [
      "Mất byte do overrun",
      "Dư tốc độ đọc",
      "Tự chuyển sang SPI",
      "Chỉ sai parity"
    ],
    "c": 0,
    "e": "Khoảng 9,6 byte tới mỗi 10 ms. Nên dùng ngắt hoặc DMA và bộ đệm.",
    "p": 37,
    "img": ""
  },
  {
    "id": "P136",
    "h": 6,
    "q": "Chuyển setTimer1(1500); while (1) { if (timer_flag_1 == 1) { ReadTemp(); setTimer1(500); } } sang SCH_AddTask tính bằng ms.",
    "a": [
      "ReadTemp,500,1500",
      "ReadTemp,1500,500",
      "ReadTemp,1500,0",
      "ReadTemp,500,500"
    ],
    "c": 1,
    "e": "Lần đầu sau 1500 ms, các lần sau cách 500 ms.",
    "p": 38,
    "img": ""
  },
  {
    "id": "P137",
    "h": 6,
    "q": "Chuyển setTimer1(1000); setTimer2(400); với timer_flag_1 gọi TaskA(); setTimer1(300); và timer_flag_2 gọi TaskB(); timer_flag_2 = 0; sang scheduler tính bằng ms.",
    "a": [
      "A(1000,300), B(400,0)",
      "A(300,1000), B(400,400)",
      "A(1000,0), B(400,300)",
      "A(300,300), B(0,400)"
    ],
    "c": 0,
    "e": "B không nạp lại nên là one-shot.",
    "p": 38,
    "img": ""
  },
  {
    "id": "P138",
    "h": 6,
    "q": "ISR 10 ms quét phím mỗi 5 tick. Theo đáp án PDF, cho phép quét ngay lúc 0, chọn D,P theo ms.",
    "a": [
      "0,5",
      "0,500",
      "0,50",
      "50,0"
    ],
    "c": 2,
    "e": "5 × 10 = 50 ms. Muốn giữ chính xác lần đầu của mã đếm từ 0, dùng D=50, P=50.",
    "p": 38,
    "img": ""
  },
  {
    "id": "P139",
    "h": 6,
    "q": "Một ứng dụng có các task tuần hoàn chu kỳ 20 ms, 50 ms và 120 ms. Tìm TICK lớn nhất để mọi chu kỳ đều là số nguyên lần tick.",
    "a": [
      "20 ms",
      "5 ms",
      "50 ms",
      "10 ms"
    ],
    "c": 3,
    "e": "ƯCLN(20,50,120) = 10 ms.",
    "p": 38,
    "img": ""
  },
  {
    "id": "P140",
    "h": 6,
    "q": "TIM2 72 MHz, PSC=7199, ARR=49. TICK?",
    "a": [
      "1 ms",
      "10 ms",
      "50 ms",
      "5 ms"
    ],
    "c": 3,
    "e": "7200 × 50 / 72000000 = 0,005 s.",
    "p": 38,
    "img": ""
  },
  {
    "id": "P141",
    "h": 6,
    "q": "Ba task P=30 ms, tick 10 ms, D=0 chạy tại 0. Bộ D nào chia đều mỗi tick?",
    "a": [
      "0,30,60",
      "0,10,20",
      "10,10,20",
      "0,0,0"
    ],
    "c": 1,
    "e": "Cần ba phần dư khác nhau theo modulo 30.",
    "p": 39,
    "img": ""
  },
  {
    "id": "P142",
    "h": 6,
    "q": "Cho SCH_AddTask(LedOn, 100, 1500); SCH_AddTask(LedOff, 400, 1500); tính bằng ms, ban đầu LED tắt. Mô tả hoạt động của LED.",
    "a": [
      "Sáng 400 ms",
      "Sáng 100 ms",
      "Sáng liên tục",
      "Bật ở 100 ms, sáng 300 ms mỗi 1,5 s"
    ],
    "c": 3,
    "e": "400 − 100 = 300 ms, hai task cùng chu kỳ 1500 ms.",
    "p": 39,
    "img": ""
  },
  {
    "id": "P143",
    "h": 6,
    "q": "ToggleLED mỗi 250 ms. Tần số nhấp nháy đầy đủ?",
    "a": [
      "2 Hz",
      "4 Hz",
      "1 Hz",
      "8 Hz"
    ],
    "c": 0,
    "e": "Hai lần đảo tạo chu kỳ 500 ms.",
    "p": 39,
    "img": ""
  },
  {
    "id": "P144",
    "h": 6,
    "q": "LED phải sáng 5 s sau lần nhấn nút cuối cùng. Mỗi lần nhấn chạy LedOn(); SCH_AddTask(LedOff, 5000, 0); nhưng không xóa task LedOff cũ. Nút nhấn tại t = 0 s và t = 3 s. Xác định hiện tượng.",
    "a": [
      "Tắt lần đầu ở 8 s",
      "Tắt ở 3 s",
      "Tắt ở 5 s thay vì 8 s",
      "Không tắt"
    ],
    "c": 2,
    "e": "Task cũ chưa bị hủy. Lưu ID để thay lịch tắt sau mỗi lần nhấn.",
    "p": 39,
    "img": ""
  },
  {
    "id": "P145",
    "h": 6,
    "q": "FSM chạy mỗi 10 ms. Cần bao nhiêu khoảng gọi để đếm đủ 3 s?",
    "a": [
      "300",
      "30",
      "3000",
      "301"
    ],
    "c": 0,
    "e": "3000/10 = 300 khoảng, không tính mốc khởi đầu là một khoảng.",
    "p": 40,
    "img": ""
  },
  {
    "id": "P146",
    "h": 6,
    "q": "Các task thêm tại t = 0. Blink phải chạy lần đầu tại t = 100 ms và chạy đúng 5 lần trong [0, 1100 ms]. Chọn câu lệnh đúng.",
    "a": [
      "Blink,100,250",
      "Blink,100,200",
      "Blink,250,100",
      "Blink,100,300"
    ],
    "c": 0,
    "e": "100,350,600,850,1100 là 5 lần kể cả biên phải.",
    "p": 40,
    "img": ""
  },
  {
    "id": "P147",
    "h": 6,
    "q": "Mảng ReadBtn(0,20), Blink(100,250), Beep(600,0) theo ms. D=0 chạy ở 0. Khi nào cả ba cùng chạy và theo thứ tự nào?",
    "a": [
      "600 ms, Beep → Blink → ReadBtn",
      "350 ms, ReadBtn → Blink → Beep",
      "600 ms, ReadBtn → Blink → Beep",
      "Không trùng"
    ],
    "c": 2,
    "e": "600 chia hết cho 20. 600−100=2×250. Beep chỉ chạy ở 600.",
    "p": 40,
    "img": ""
  },
  {
    "id": "P148",
    "h": 6,
    "q": "Đèn cho người đi bộ dùng SetRed() và SetGreen() , sáng Đỏ 3 s rồi Xanh 2 s, lặp lại, bắt đầu bằng Đỏ tại t = 0. Chọn cặp lệnh SCH_AddTask tính bằng ms.",
    "a": [
      "Red(0,3000), Green(0,2000)",
      "Red(0,5000), Green(3000,5000)",
      "Red(0,5000), Green(2000,5000)",
      "Red(3000,5000), Green(0,5000)"
    ],
    "c": 1,
    "e": "Chu kỳ 5000 ms, xanh bắt đầu sau 3000 ms.",
    "p": 40,
    "img": ""
  },
  {
    "id": "P149",
    "h": 6,
    "q": "A mất 2 ms mỗi 10 ms, B 5 ms mỗi 20 ms, C 3 ms mỗi 50 ms. Tải CPU?",
    "a": [
      "50%",
      "51%",
      "60%",
      "49%"
    ],
    "c": 1,
    "e": "2/10 + 5/20 + 3/50 = 0,51.",
    "p": 41,
    "img": ""
  },
  {
    "id": "P150",
    "h": 6,
    "q": "Add(TaskB,300,1000) theo ms, tick 10 ms, thêm ở 0. Lần đầu khi nào?",
    "a": [
      "1000 ms",
      "1300 ms",
      "3000 ms",
      "300 ms"
    ],
    "c": 3,
    "e": "Delay quyết định lần đầu sau 30 tick, Period quyết định khoảng lặp.",
    "p": 41,
    "img": ""
  },
  {
    "id": "C1",
    "h": 1,
    "q": "RISC là viết tắt của:",
    "a": [
      "Rapid Integrated System Core",
      "Register Instruction Sequence Controller",
      "Reduced Instruction Set Computer",
      "Reduced Internal Signal Circuit"
    ],
    "c": 2,
    "e": "RISC = Reduced Instruction Set Computer – tập lệnh rút gọn, đơn giản.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C2",
    "h": 5,
    "q": "Trong một ứng dụng dùng scheduler, hàm SCH_Update() nên được gọi ở đâu?",
    "a": [
      "Trong hàm phục vụ ngắt timer, mỗi tick một lần",
      "Bên trong từng task",
      "Một lần duy nhất trước vòng while(1)",
      "Trong vòng while(1), ngay sau SCH_Dispatch_Tasks()"
    ],
    "c": 0,
    "e": "SCH_Update() cập nhật thời gian chờ nên phải chạy đều đặn theo nhịp tick trong ngắt timer; SCH_Dispatch_Tasks() mới là hàm đặt trong while(1).",
    "p": 0,
    "img": ""
  },
  {
    "id": "C3",
    "h": 2,
    "q": "Một nút nhấn được nối giữa chân GPIO và GND, trên board không có điện trở ngoài. Chân này nên được cấu hình ở chế độ:",
    "a": [
      "Output Push-Pull",
      "Input Pull-down",
      "Analog",
      "Input Pull-up"
    ],
    "c": 3,
    "e": "Pull-up nội giữ chân ở mức 1 khi nhả; khi nhấn chân bị kéo xuống GND → đọc 0. Pull-down sẽ cho mức 0 cả khi nhấn lẫn khi nhả.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C4",
    "h": 3,
    "q": "Trong khung truyền UART, bit Start có mức logic:",
    "a": [
      "0 (mức thấp)",
      "1 (mức cao)",
      "Bằng bit dữ liệu đầu tiên",
      "Do bit parity quyết định"
    ],
    "c": 0,
    "e": "Đường UART rảnh ở mức 1; cạnh xuống sang mức 0 của bit Start báo hiệu bắt đầu khung.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C5",
    "h": 3,
    "q": "Trong giao tiếp SPI, đường mang dữ liệu từ Slave về Master là:",
    "a": [
      "MOSI",
      "SCLK",
      "MISO",
      "CS"
    ],
    "c": 2,
    "e": "MISO = Master In Slave Out. MOSI theo chiều ngược lại; SCLK là clock; CS chọn slave.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C6",
    "h": 4,
    "q": "Khi hiện thực FSM bằng cấu trúc switch(status), biến status có vai trò:",
    "a": [
      "Đếm số lần nhấn nút",
      "Lưu trạng thái hiện tại của máy; mỗi case tương ứng một trạng thái",
      "Lưu giá trị của timer",
      "Lưu chu kỳ của ngắt timer"
    ],
    "c": 1,
    "e": "status giữ trạng thái hiện tại; mỗi nhánh case xử lý hành động và các phép chuyển của một trạng thái.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C7",
    "h": 6,
    "q": "Task được thêm bằng SCH_AddTask(TaskB, 300, 1000) thực thi lần đầu tại thời điểm nào? (DELAY, PERIOD tính bằng ms; TICK = 10 ms)",
    "a": [
      "t = 0",
      "t = 1000 ms",
      "t = 1300 ms",
      "t = 300 ms"
    ],
    "c": 3,
    "e": "Lần đầu chạy sau DELAY = 300 ms; các lần sau cách nhau PERIOD = 1000 ms (1300, 2300, …).",
    "p": 0,
    "img": ""
  },
  {
    "id": "C8",
    "h": 1,
    "q": "Ưu điểm chính của kiến trúc Harvard so với Von Neumann là:",
    "a": [
      "Bộ nhớ và bus của lệnh và dữ liệu tách riêng nên có thể nạp lệnh và truy cập dữ liệu cùng lúc",
      "Dùng chung một bus nên phần cứng đơn giản hơn",
      "Không cần thanh ghi PC",
      "Cho phép tập lệnh phức tạp hơn"
    ],
    "c": 0,
    "e": "Tách riêng đường lệnh và đường dữ liệu loại bỏ “nút cổ chai” bus dùng chung của Von Neumann.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C9",
    "h": 2,
    "q": "Timer nhận clock 48 MHz. Cấu hình nào sinh ngắt với chu kỳ đúng 10 ms? (chu kỳ = (PSC+1)(ARR+1) / f)",
    "a": [
      "PSC = 479, ARR = 99",
      "PSC = 4799, ARR = 99",
      "PSC = 4800, ARR = 100",
      "PSC = 4799, ARR = 999"
    ],
    "c": 1,
    "e": "(4799+1)(99+1) = 480 000; 480 000 / 48 MHz = 10 ms. Phương án A cho 1 ms, D cho 100 ms, C quên “+1” nên ra ≈ 10,1 ms.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C10",
    "h": 2,
    "q": "Một kênh PWM có ARR = 999. Để có duty cycle 25%, thanh ghi CCR cần đặt bằng:",
    "a": [
      "25",
      "249",
      "250",
      "750"
    ],
    "c": 2,
    "e": "Duty = CCR / (ARR + 1) = 250 / 1000 = 25%. 750 cho duty 75%.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C11",
    "h": 2,
    "q": "ADC 12-bit, điện áp tham chiếu 3,3 V, đọc được giá trị 2048. Điện áp ngõ vào xấp xỉ:",
    "a": [
      "0,83 V",
      "1,65 V",
      "2,48 V",
      "3,30 V"
    ],
    "c": 1,
    "e": "V ≈ 2048 × 3,3 / 4095 ≈ 1,65 V (khoảng một nửa thang đo).",
    "p": 0,
    "img": ""
  },
  {
    "id": "C12",
    "h": 2,
    "q": "Điểm khác biệt đặc trưng của WWDG so với IWDG trên STM32 là:",
    "a": [
      "WWDG chỉ chấp nhận việc refresh trong một “cửa sổ” thời gian; refresh quá sớm hoặc quá muộn đều gây reset",
      "WWDG không thể reset vi điều khiển",
      "WWDG chạy bằng clock LSI độc lập nên vẫn hoạt động khi clock chính bị hỏng",
      "WWDG dùng để sinh tín hiệu PWM"
    ],
    "c": 0,
    "e": "Cửa sổ thời gian là đặc trưng của WWDG. Clock LSI độc lập là đặc điểm của IWDG.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C13",
    "h": 3,
    "q": "Vì sao hai đường SDA và SCL của bus I2C bắt buộc phải có điện trở kéo lên?",
    "a": [
      "Để tăng tốc độ baud",
      "Để chọn địa chỉ thiết bị",
      "Để tạo bit parity",
      "Vì các thiết bị chỉ kéo đường xuống mức thấp (open-drain); mức cao do điện trở kéo lên tạo ra"
    ],
    "c": 3,
    "e": "Ngõ ra open-drain chỉ kéo xuống 0. Điện trở kéo lên đưa đường lên 1 khi không thiết bị nào kéo, đồng thời cho phép nhiều thiết bị dùng chung bus an toàn.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C14",
    "h": 4,
    "q": "Một FSM có: trạng thái 1 kéo dài 2000 ms bằng timer2, hết giờ thì sang trạng thái 2; trạng thái 2 kéo dài 4000 ms bằng timer2 (hết giờ về trạng thái 0) hoặc về trạng thái 0 ngay khi nhấn nút 1. Câu lệnh cần thiết và đủ cho phần TODO là:\ncase 1:\n    if (timer2_flag == 1) {\n        // TODO\n    }\n    break;",
    "a": [
      "status = 2; setTimer2(2000);",
      "status = 2;",
      "status = 2; setTimer2(4000);",
      "status = 1; setTimer2(4000);"
    ],
    "c": 2,
    "e": "Khi vào trạng thái 2 phải nạp timer của trạng thái đích: 4000 ms. Nút 1 dùng cờ nên không cần nạp thêm timer.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C15",
    "h": 5,
    "q": "Tại t = 0 các task được thêm lần lượt: A(DELAY = 2, PERIOD = 4); B(DELAY = 1, PERIOD = 3); C(DELAY = 5, PERIOD = 0). Với bộ lập lịch O(N), tổng số lần thực thi của tất cả các task trong khoảng t ∈ [0, 12] và thứ tự thực thi tại t = 10 là:",
    "a": [
      "7 lần; tại t = 10: A rồi B",
      "8 lần; tại t = 10: B rồi A",
      "9 lần; tại t = 10: A rồi B",
      "8 lần; tại t = 10: A rồi B"
    ],
    "c": 3,
    "e": "A: 2, 6, 10 (3 lần); B: 1, 4, 7, 10 (4 lần); C one-shot: 5 (1 lần) → 8 lần. Tại t = 10, A và B cùng đến hạn, A đứng trước trong mảng nên chạy trước.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C16",
    "h": 5,
    "q": "Tại t = 0 các task được thêm lần lượt: A(DELAY = 4, PERIOD = 4); B(DELAY = 2, PERIOD = 0); C(DELAY = 4, PERIOD = 6); D(DELAY = 7, PERIOD = 7). Với bộ lập lịch O(1) (delay tương đối; task mới đứng sau các task cùng thời điểm đến hạn), danh sách liên kết ngay sau khi thêm đủ các task là:",
    "a": [
      "B(2) → A(4) → C(4) → D(7)",
      "B(2) → C(2) → A(0) → D(3)",
      "B(2) → A(2) → C(0) → D(3)",
      "A(4) → B(2) → C(4) → D(7)"
    ],
    "c": 2,
    "e": "Thời điểm đến hạn: B 2, A 4, C 4 (thêm sau A nên đứng sau A), D 7. Delay tương đối: 2, 4−2 = 2, 4−4 = 0, 7−4 = 3.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C17",
    "h": 4,
    "q": "Ngắt timer 10 ms gọi timerRun(). Hàm setTimer1(duration) gán timer1_counter = duration / 10 (chia nguyên) và xóa cờ; timerRun() giảm bộ đếm và bật timer1_flag khi bộ đếm về 0. Gọi setTimer1(255) thì timer1_flag bật sau khoảng:",
    "a": [
      "255 ms",
      "250 ms",
      "260 ms",
      "Không bao giờ bật vì 255 không chia hết cho 10"
    ],
    "c": 1,
    "e": "255 / 10 = 25 (chia nguyên) → 25 tick × 10 ms = 250 ms. Thời gian luôn bị làm tròn xuống bội số của TICK.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C18",
    "h": 3,
    "q": "Master I2C cần ĐỌC dữ liệu từ cảm biến có địa chỉ 7-bit 0x48. Byte đầu tiên Master gửi sau điều kiện START là:",
    "a": [
      "0x48",
      "0x90",
      "0x91",
      "0x49"
    ],
    "c": 2,
    "e": "Byte = (0x48 << 1) | R/W. 0x48 << 1 = 0x90; đọc nên R/W = 1 → 0x91. 0x90 là byte cho thao tác ghi.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C19",
    "h": 1,
    "q": "Một CPU có pipeline 5 tầng, mỗi tầng 1 chu kỳ clock. Thực thi 10 lệnh liên tiếp, không có xung đột hay rẽ nhánh, cần tối thiểu bao nhiêu chu kỳ?",
    "a": [
      "10",
      "14",
      "15",
      "50"
    ],
    "c": 1,
    "e": "Lệnh đầu cần 5 chu kỳ để đi hết pipeline, mỗi lệnh sau hoàn tất thêm 1 chu kỳ: 5 + (10 − 1) = 14. 50 là trường hợp không có pipeline.",
    "p": 0,
    "img": ""
  },
  {
    "id": "C20",
    "h": 4,
    "q": "Một FSM 2 trạng thái: ở trạng thái 0, nếu button1_flag == 1 thì sang trạng thái 1; ở trạng thái 1, nếu button1_flag == 1 thì về trạng thái 0. Lập trình viên quên xóa button1_flag về 0 sau khi xử lý. Khi người dùng nhấn nút 1 một lần, hiện tượng là:",
    "a": [
      "Hệ thống chuyển qua lại liên tục giữa trạng thái 0 và 1 ở mỗi vòng lặp",
      "Hệ thống chuyển sang trạng thái 1 rồi đứng yên đúng như mong muốn",
      "Hệ thống không chuyển trạng thái",
      "Vi điều khiển bị reset"
    ],
    "c": 0,
    "e": "Cờ vẫn bằng 1 nên mỗi lần vòng lặp chạy qua, điều kiện chuyển của trạng thái hiện tại luôn đúng → FSM dao động 0 ↔ 1 liên tục.",
    "p": 0,
    "img": ""
  },
  {
    "id": "F1",
    "h": 4,
    "q": "Cho máy trạng thái như Hình 1. Phát biểu nào sau đây là đúng?",
    "a": [
      "Khi đang ở trạng thái 0, nếu button1_flag == 1 thì hệ thống chuyển đến trạng thái 2",
      "Khi đang ở trạng thái 2, nếu timer2_flag == 1 thì hệ thống chuyển đến trạng thái 0",
      "Khi đang ở trạng thái 1, nếu button1_flag == 1 thì hệ thống chuyển đến trạng thái 2",
      "Khi đang ở trạng thái 0, nếu timer3_flag == 1 thì hệ thống chuyển đến trạng thái 1"
    ],
    "c": 2,
    "e": "Trên Hình 1 có mũi tên từ trạng thái 1 sang trạng thái 2 với nhãn button1_flag == 1 → C đúng.\nA sai: trạng thái 0 chỉ có một mũi tên đi ra (timer1_flag, sang 1). B sai: trạng thái 2 về 0 bằng timer3_flag, không phải timer2_flag. D sai: trạng thái 0 sang 1 bằng timer1_flag.\nMẹo: luôn đọc mũi tên theo chiều nguồn → đích và đối chiếu đúng tên cờ.",
    "p": 0,
    "img": "images/fsm/F1.webp"
  },
  {
    "id": "F2",
    "h": 4,
    "q": "Thiết kế FSM cho đèn giao thông một hướng: Đỏ 5 s → Xanh 3 s → Vàng 2 s → quay lại Đỏ, lặp vô hạn. Thiết kế tối giản và đúng là:",
    "a": [
      "3 trạng thái, 1 timer: mỗi lần chuyển trạng thái nạp lại timer với thời lượng của trạng thái đích",
      "3 trạng thái, bắt buộc 3 timer riêng cho 3 màu",
      "1 trạng thái, 3 timer chạy song song",
      "3 trạng thái, không cần timer, dùng HAL_Delay() trong mỗi trạng thái"
    ],
    "c": 0,
    "e": "Ba màu là ba chế độ hoạt động → 3 trạng thái. Ba khoảng 5 s, 3 s, 2 s diễn ra nối tiếp, không chồng lên nhau, nên một timer là đủ: ví dụ chuyển Đỏ → Xanh thì status = XANH; setTimer1(3000);.\nB không sai về chức năng nhưng không tối giản. C không biểu diễn được thứ tự màu. D dùng HAL_Delay() làm chặn chương trình, không phản hồi được sự kiện khác.",
    "p": 0,
    "img": ""
  },
  {
    "id": "F3",
    "h": 4,
    "q": "Cho máy trạng thái như Hình 1. Hệ thống bắt đầu ở trạng thái 0, mọi phép chuyển được hiện thực đúng. Lần lượt xảy ra các sự kiện làm các cờ sau bằng 1: button1_flag, timer1_flag, timer2_flag, timer1_flag, button1_flag, timer2_flag, button1_flag (mỗi sự kiện chỉ có tác dụng nếu trạng thái hiện tại có phép chuyển tương ứng; nếu không, sự kiện bị bỏ qua). Sau sự kiện cuối cùng, hệ thống ở trạng thái nào?",
    "a": [
      "Trạng thái 0",
      "Trạng thái 1",
      "Trạng thái 2",
      "FSM bị kẹt ở trạng thái 2"
    ],
    "c": 1,
    "e": "1 · button1_flag · 0 · 0 (bỏ qua – trạng thái 0 không có mũi tên button1)\n2 · timer1_flag · 0 · 1\n3 · timer2_flag · 1 · 0\n4 · timer1_flag · 0 · 1\n5 · button1_flag · 1 · 2\n6 · timer2_flag · 2 · 2 (bỏ qua – trạng thái 2 chỉ nhận timer3 và button1)\n7 · button1_flag · 2 · 1\nKết quả cuối cùng: trạng thái 1. Hai bẫy chính là sự kiện 1 và sự kiện 6 — cả hai đều bị bỏ qua vì trạng thái hiện tại không có phép chuyển tương ứng.",
    "p": 0,
    "img": "images/fsm/F3.webp"
  },
  {
    "id": "F4",
    "h": 4,
    "q": "Cho đoạn chương trình hiện thực một FSM (TICK = 10 ms; setTimerX() nạp timer và xóa cờ tương ứng). Mô tả nào đúng với hoạt động ở trạng thái 1?\ncase 0:\n    if (timer1_flag == 1) {\n        status = 1;\n        setTimer2(3000);\n        setTimer3(500);\n    }\n    break;\ncase 1:\n    if (timer3_flag == 1) {\n        ToggleLED();\n        setTimer3(500);\n    }\n    if (timer2_flag == 1 || button1_flag == 1) {\n        button1_flag = 0;\n        status = 0;\n        setTimer1(2000);\n    }\n    break;",
    "a": [
      "LED đảo trạng thái một lần duy nhất; hệ thống ở trạng thái 1 trong 500 ms",
      "LED đảo mỗi 3 s; hệ thống về trạng thái 0 sau 500 ms",
      "LED đảo mỗi 500 ms; hệ thống chỉ về trạng thái 0 khi nhấn nút 1",
      "LED đảo mỗi 500 ms; hệ thống về trạng thái 0 sau 3 s hoặc ngay khi nhấn nút 1, rồi ở trạng thái 0 trong 2 s"
    ],
    "c": 3,
    "e": "Khi vào trạng thái 1, hai timer được nạp: timer2 = 3000 ms (thời lượng của trạng thái 1) và timer3 = 500 ms (chu kỳ đảo LED).\nNhánh timer3_flag là vòng tự lặp: đảo LED rồi nạp lại timer3 → LED đảo đều mỗi 500 ms. Nhánh thứ hai thoát về trạng thái 0 khi hết 3 s hoặc khi nhấn nút 1, đồng thời nạp timer1 = 2000 ms cho trạng thái 0.\nA sai vì timer3 được nạp lại. B hoán đổi vai trò hai timer. C bỏ sót điều kiện timer2_flag.",
    "p": 0,
    "img": ""
  },
  {
    "id": "F5",
    "h": 4,
    "q": "Cho máy trạng thái như Hình 2. Thông số: trạng thái 0 kéo dài 3000 ms bằng timer1; ở trạng thái 1, BlinkLED() được thực hiện mỗi 200 ms bằng timer2 và trạng thái 1 kéo dài 5000 ms bằng timer3; trạng thái 2 chờ nút 2. Các câu lệnh nào là cần thiết và đủ cho phần TODO, ứng với phép chuyển 0 → 1, để TẤT CẢ các hoạt động và điều kiện chuyển ở trạng thái đích hoạt động đúng?\n\ncase 0:\n    if (timer1_flag == 1) {\n        // TODO\n    }\n    break;",
    "a": [
      "status = 1; setTimer2(200); setTimer3(5000);",
      "status = 1; setTimer3(5000);",
      "status = 1; setTimer1(3000); setTimer2(200);",
      "setTimer2(200); setTimer3(5000);"
    ],
    "c": 0,
    "e": "Trạng thái đích là 1. Trạng thái 1 dùng hai timer: timer2 cho vòng tự lặp BlinkLED() mỗi 200 ms và timer3 cho thời lượng 5000 ms (điều kiện chuyển 1 → 2). Nút 1 dùng cờ, không cần timer.\nDo đó cần: status = 1; setTimer2(200); setTimer3(5000);.\nB thiếu timer2 → BlinkLED() không chạy (hoặc chạy sai thời điểm do cờ cũ). C nạp timer1 của trạng thái nguồn và thiếu timer3 → không bao giờ sang trạng thái 2. D thiếu status = 1 → hệ thống vẫn ở trạng thái 0.",
    "p": 0,
    "img": "images/fsm/F5.webp"
  },
  {
    "id": "F6",
    "h": 4,
    "q": "Cho máy trạng thái như Hình 1. Thông số: trạng thái 0 kéo dài 2000 ms bằng timer1; trạng thái 1 kéo dài 3000 ms bằng timer2; trạng thái 2 kéo dài 4000 ms bằng timer3. Tại t = 0 hệ thống ở trạng thái 0 và timer1 vừa được nạp; mọi phép chuyển được hiện thực đúng (mỗi lần vào trạng thái đều nạp timer của trạng thái đó), FSM phản hồi tức thời. Nút 1 được nhấn tại t = 1000 ms và tại t = 3500 ms. Hệ thống vào trạng thái 1 lần thứ 2 tại thời điểm nào?",
    "a": [
      "t = 7500 ms",
      "t = 5000 ms",
      "t = 9500 ms",
      "t = 7000 ms"
    ],
    "c": 2,
    "e": "t = 1000 · Nhấn nút 1 · 0 · 0 (bỏ qua – trạng thái 0 không nhận button1)\nt = 2000 · timer1 hết giờ · 0 · 1 (lần 1) – nạp timer2 = 3000 → hết giờ tại 5000\nt = 3500 · Nhấn nút 1 · 1 · 2 – nạp timer3 = 4000 → hết giờ tại 7500\nt = 5000 · timer2 bật cờ · 2 · 2 (bỏ qua – trạng thái 2 không kiểm tra timer2)\nt = 7500 · timer3 hết giờ · 2 · 0 – nạp timer1 = 2000 → hết giờ tại 9500\nt = 9500 · timer1 hết giờ · 0 · 1 (lần 2)\nHệ thống vào trạng thái 1 lần thứ 2 tại t = 9500 ms.\nA (7500) là thời điểm hệ thống về trạng thái 0, chưa phải vào trạng thái 1. B (5000) là thời điểm timer2 bật cờ — nhưng lúc đó hệ thống đã ở trạng thái 2 nên cờ này không có tác dụng. D (7000) là kết quả nếu bỏ qua lần nhấn nút tại 3500 ms (1 → 0 tại 5000, 0 → 1 tại 7000).",
    "p": 0,
    "img": "images/fsm/F6.webp"
  },
  {
    "id": "G1",
    "h": 1,
    "q": "Trong chương trình C chạy trên vi điều khiển, một biến cục bộ (KHÔNG có từ khóa static) khai báo bên trong một hàm thường được cấp phát ở vùng nhớ nào?",
    "a": [
      "Bộ nhớ chương trình Flash",
      "Vùng dữ liệu tĩnh (Static Data)",
      "Stack",
      "Heap"
    ],
    "c": 2,
    "e": "Biến cục bộ, tham số hàm và địa chỉ trả về được đặt trên Stack, tự giải phóng khi hàm kết thúc. So sánh: biến toàn cục/static → Static Data; malloc() → Heap; hằng số và mã lệnh → Flash. Câu hỏi giúp hoàn thiện bản đồ 4 vùng nhớ.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G2",
    "h": 1,
    "q": "Trình tự thao tác nào sau đây mô tả ĐÚNG pha lấy lệnh (Fetch)?",
    "a": [
      "ALU tính địa chỉ → IR đưa địa chỉ ra bus → PC nhận mã lệnh",
      "Nội dung PC được đưa ra bus địa chỉ → mã lệnh tại ô nhớ đó được nạp vào IR → PC tăng để trỏ tới lệnh kế tiếp",
      "IR đưa địa chỉ ra bus → mã lệnh được nạp vào PC → ALU giải mã lệnh",
      "CU thực thi lệnh → PC được nạp mã lệnh → IR tăng lên"
    ],
    "c": 1,
    "e": "PC luôn giữ địa chỉ, IR giữ nội dung lệnh. Fetch: địa chỉ trong PC ra bus địa chỉ, bộ nhớ trả mã lệnh qua bus dữ liệu vào IR, sau đó PC tăng. Giải mã là việc của CU, không phải ALU. Các phương án sai đều hoán đổi vai trò PC/IR/ALU/CU.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G3",
    "h": 1,
    "q": "Cho bốn lệnh: (i) MOV R0, #5   (ii) MOV R0, R1   (iii) LDR R0, [R1]   (iv) LDR R0, [R1, #8]. Cách ghép phương pháp định vị nào sau đây là ĐÚNG?",
    "a": [
      "(i) Trực tiếp – (ii) Thanh ghi – (iii) Chỉ số – (iv) Gián tiếp thanh ghi",
      "(i) Tức thời – (ii) Gián tiếp thanh ghi – (iii) Thanh ghi – (iv) Trực tiếp",
      "(i) Thanh ghi – (ii) Tức thời – (iii) Chỉ số – (iv) Gián tiếp thanh ghi",
      "(i) Tức thời – (ii) Thanh ghi – (iii) Gián tiếp thanh ghi – (iv) Chỉ số (nền + độ dời)"
    ],
    "c": 3,
    "e": "Dấu # báo hằng số nằm ngay trong lệnh (tức thời). Chỉ tên thanh ghi → thanh ghi. Ngoặc vuông [R1] → địa chỉ nằm trong R1 (gián tiếp thanh ghi, như *p). [R1, #8] → địa chỉ = R1 + 8 (chỉ số/nền + độ dời, như a[i]). Nhận diện ký hiệu # và [ ] là chìa khóa.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G4",
    "h": 1,
    "q": "Một CPU có bus địa chỉ 20 bit, mỗi địa chỉ tương ứng 1 byte. Không gian địa chỉ tối đa và địa chỉ cuối cùng (dạng hex) lần lượt là:",
    "a": [
      "1 MB và 0xFFFFF",
      "1 MB và 0x100000",
      "64 KB và 0xFFFF",
      "20 KB và 0x4FFF"
    ],
    "c": 0,
    "e": "2²⁰ = 1 048 576 byte = 1 MB. Địa chỉ bắt đầu từ 0 nên địa chỉ cuối = 2²⁰ − 1 = 0xFFFFF (5 chữ số hex = 20 bit). 0x100000 cần 21 bit; 64 KB ứng với bus 16 bit. Câu hỏi nối kiến thức bus địa chỉ với hệ đếm hex.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G5",
    "h": 1,
    "q": "Xét các phát biểu: (I) RISC chỉ truy cập bộ nhớ thông qua các lệnh LOAD/STORE. (II) CISC có nhiều chế độ định vị địa chỉ hơn RISC. (III) Với cùng một tác vụ, chương trình RISC luôn có ít lệnh hơn chương trình CISC. (IV) CISC thường dùng vi chương trình (microcode) để giải mã các lệnh phức tạp. Các phát biểu ĐÚNG là:",
    "a": [
      "I và III",
      "I, II và IV",
      "II, III và IV",
      "Cả I, II, III và IV"
    ],
    "c": 1,
    "e": "(I), (II), (IV) đúng theo bảng so sánh. (III) sai: RISC có tập lệnh ít và đơn giản, nên một tác vụ phức tạp phải ghép nhiều lệnh đơn giản → chương trình thường có NHIỀU lệnh hơn; bù lại mỗi lệnh chạy nhanh và dễ pipeline. Câu hỏi tổng hợp toàn bộ bảng RISC/CISC.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G6",
    "h": 2,
    "q": "Một chân GPIO được cấu hình Input KHÔNG có điện trở kéo (No pull / Floating) và để hở mạch bên ngoài. Giá trị đọc được từ chân này là:",
    "a": [
      "Luôn là mức 1 (HIGH)",
      "Luôn là mức 0 (LOW)",
      "Không xác định, có thể thay đổi theo nhiễu.",
      "Một giá trị analog từ 0 đến 4095"
    ],
    "c": 2,
    "e": "Không có điện trở kéo, chân ở trạng thái trở kháng cao nên điện áp “thả nổi”, bị ảnh hưởng bởi nhiễu và điện tích tĩnh → giá trị không xác định. Đây là lý do nút nhấn luôn cần Pull-up hoặc Pull-down (nội hoặc ngoài). Giá trị 0–4095 là của ADC 12 bit, không phải Input số.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G7",
    "h": 2,
    "q": "Một LED được nối theo kiểu: VCC (3.3V) → điện trở → LED (anode về phía điện trở) → chân PB0. PB0 cấu hình Output Push-Pull. Để LED SÁNG, cần:",
    "a": [
      "Ghi PB0 = 1 (HIGH)",
      "Ghi PB0 = 0 (LOW).",
      "Cấu hình lại PB0 thành Input Pull-up",
      "Không cần điều khiển, LED luôn sáng"
    ],
    "c": 1,
    "e": "Đây là kiểu nối sink: dòng chạy từ VCC qua LED vào chân GPIO. Ghi 0 → chân ở 0V, có chênh áp qua LED nên LED sáng; ghi 1 → hai đầu cùng 3.3V, LED tắt. Khác với kiểu source (GPIO → R → LED → GND) quen thuộc, nơi ghi 1 mới sáng.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G8",
    "h": 2,
    "q": "Chân GPIO Output Push-Pull xuất mức HIGH = 3.3V điều khiển một LED đỏ có điện áp thuận V_F = 2.0V. Để dòng qua LED là 10 mA (bỏ qua sụt áp trên transistor ngõ ra), điện trở hạn dòng cần chọn xấp xỉ:",
    "a": [
      "330 Ω",
      "200 Ω",
      "13 Ω",
      "130 Ω."
    ],
    "c": 3,
    "e": "R = (V_OUT − V_F) / I = (3.3 − 2.0) / 0.010 = 130 Ω. Phương án 330 Ω là giá trị “quen tay” nhưng chỉ cho ≈ 3.9 mA; 13 Ω sai đơn vị (quên đổi mA → A). Câu hỏi rèn kỹ năng thiết kế mạch ngõ ra.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G9",
    "h": 2,
    "q": "Nút nhấn nối giữa PA1 và GND, PA1 cấu hình GPIO_MODE_INPUT + GPIO_PULLUP. LED nối vào PA5 (Output Push-Pull, PA5 = 1 thì LED sáng). Xét đoạn chương trình:\nwhile (1) {\n  if (HAL_GPIO_ReadPin(GPIOA, GPIO_PIN_1) == GPIO_PIN_SET)\n    HAL_GPIO_WritePin(GPIOA, GPIO_PIN_5, GPIO_PIN_SET);\n  else\n    HAL_GPIO_WritePin(GPIOA, GPIO_PIN_5, GPIO_PIN_RESET);\n}\nHành vi của LED là:",
    "a": [
      "LED sáng khi KHÔNG nhấn nút, tắt khi đang nhấn",
      "LED sáng khi nhấn nút, tắt khi thả nút",
      "LED luôn tắt",
      "LED nhấp nháy ngẫu nhiên do chân thả nổi"
    ],
    "c": 0,
    "e": "Với Pull-up, không nhấn → PA1 đọc 1 (GPIO_PIN_SET) → LED sáng; nhấn → PA1 nối GND đọc 0 → LED tắt. Đây là logic ngược (active-low). Muốn LED sáng khi nhấn phải so sánh với GPIO_PIN_RESET. Chân không thả nổi vì đã có Pull-up.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G10",
    "h": 2,
    "q": "Ba thiết bị A, B, C có ngõ ra Open-Drain cùng nối vào một dây, dây có MỘT điện trở kéo lên 4.7 kΩ nối 3.3V. Tại một thời điểm: A ghi 1, B ghi 0, C ghi 1. Nhận định ĐÚNG về mức logic trên dây và dòng qua điện trở kéo lên là:",
    "a": [
      "Dây ở mức HIGH vì đa số thiết bị ghi 1",
      "Ngắn mạch giữa A, C và B, có thể hỏng chân",
      "Dây ở mức LOW; dòng ≈ 0.7 mA chảy qua điện trở kéo lên vào transistor của B",
      "Dây ở mức LOW; dòng ≈ 2.1 mA vì chia đều cho ba thiết bị"
    ],
    "c": 2,
    "e": "Open-Drain ghi 1 là nhả (trở kháng cao), chỉ B đang kéo xuống → dây LOW (wired-AND). Dòng I = 3.3V / 4.7kΩ ≈ 0.70 mA, chỉ chảy qua transistor của B, không chia cho A và C. Không có ngắn mạch vì không thiết bị nào chủ động kéo lên VCC. Nếu cả ba là Push-Pull, A/C xuất 3.3V trong khi B xuất 0V → ngắn mạch — đây là lý do bus dùng chung phải là Open-Drain.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G11",
    "h": 2,
    "q": "Sau khi chương trình phục vụ ngắt (ISR) thực thi xong, CPU sẽ:",
    "a": [
      "Khởi động lại (reset) toàn bộ chương trình",
      "Khôi phục ngữ cảnh và tiếp tục chương trình chính tại đúng vị trí bị ngắt",
      "Nhảy về đầu vòng lặp while(1)",
      "Dừng lại cho tới khi có ngắt tiếp theo"
    ],
    "c": 1,
    "e": "Trước khi vào ISR, CPU đã lưu ngữ cảnh (PC, thanh ghi) lên Stack; khi thoát ISR, ngữ cảnh được khôi phục nên chương trình chính chạy tiếp ngay lệnh bị gián đoạn, như chưa từng bị ngắt. Đây là nền tảng để ngắt “trong suốt” với chương trình chính.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G12",
    "h": 2,
    "q": "Cho các bước: (1) CPU lưu ngữ cảnh; (2) Ngoại vi đặt cờ ngắt; (3) Thực thi ISR; (4) NVIC kiểm tra cho phép/ưu tiên và báo CPU; (5) CPU tra bảng vector lấy địa chỉ ISR; (6) Khôi phục ngữ cảnh và quay về. Thứ tự ĐÚNG là:",
    "a": [
      "4 → 2 → 5 → 1 → 3 → 6",
      "2 → 1 → 4 → 3 → 5 → 6",
      "1 → 2 → 4 → 5 → 3 → 6",
      "2 → 4 → 1 → 5 → 3 → 6"
    ],
    "c": 3,
    "e": "Sự kiện phải xảy ra trước (cờ ngắt, bước 2), NVIC mới phân xử (4). CPU lưu ngữ cảnh (1) và dùng bảng vector để tìm ISR (5), rồi thực thi (3), cuối cùng khôi phục (6). Câu hỏi hệ thống hóa toàn bộ chuỗi xử lý ngắt thay vì từng khái niệm rời rạc.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G13",
    "h": 2,
    "q": "Một timer đang được cấu hình với HCLK = 8 MHz, Prescaler = 7999, Counter = 9, cho chu kỳ ngắt 10 ms. Nếu nâng HCLK lên 16 MHz nhưng KHÔNG sửa Prescaler và Counter, chu kỳ ngắt mới là:",
    "a": [
      "5 ms",
      "20 ms",
      "10 ms (không đổi)",
      "2.5 ms"
    ],
    "c": 0,
    "e": "T = (7999 + 1)(9 + 1) / f_CLK = 80 000 / f_CLK. Với 16 MHz: T = 80 000 / 16 000 000 = 5 ms. Chu kỳ tỉ lệ nghịch với f_CLK: clock tăng gấp đôi thì chu kỳ giảm một nửa. Khi đổi cấu hình clock trong CubeMX phải tính lại Prescaler/Counter.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G14",
    "h": 2,
    "q": "Timer đã được khởi động bằng HAL_TIM_Base_Start_IT() và dùng debugger xác nhận hàm callback CÓ được gọi. Tuy nhiên khi biên dịch với tối ưu hóa (-O2), LED không bao giờ đổi trạng thái:\nuint8_t flag = 0;\nvoid HAL_TIM_PeriodElapsedCallback(TIM_HandleTypeDef *htim) {\n  flag = 1;\n}\nint main(void) {\n  /* ... khởi tạo ... */\n  while (1) {\n    if (flag) { flag = 0; HAL_GPIO_TogglePin(LED_GPIO_Port, LED_Pin); }\n  }\n}\nNguyên nhân và cách sửa hợp lý nhất là:",
    "a": [
      "Chu kỳ ngắt quá nhỏ; cần tăng Prescaler",
      "Biến flag phải khai báo const để không bị thay đổi",
      "Trình biên dịch giữ flag trong thanh ghi và không đọc lại từ RAM; cần khai báo volatile uint8_t flag",
      "Không được gọi HAL_GPIO_TogglePin trong hàm main"
    ],
    "c": 2,
    "e": "Trình biên dịch thấy trong while(1) không có lệnh nào ghi flag = 1 nên có thể tối ưu, chỉ đọc flag một lần vào thanh ghi. Từ khóa volatile buộc mỗi lần truy cập đều đọc lại bộ nhớ, nhìn thấy thay đổi do ISR. Đây là quy tắc bắt buộc cho mọi biến dùng chung ISR – main.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G15",
    "h": 2,
    "q": "Ngắt timer có chu kỳ 500 µs, mỗi lần ISR thực thi mất 40 µs. Tỉ lệ thời gian CPU dành cho ISR là bao nhiêu, và điều gì xảy ra nếu một sinh viên thêm vòng chờ khiến ISR kéo dài 600 µs?",
    "a": [
      "0.8%; hệ thống vẫn hoạt động bình thường",
      "8%; vì 600 µs > 500 µs, ngắt mới đến trước khi ISR cũ xong nên ngắt bị dồn/mất và chương trình chính gần như không được chạy",
      "12.5%; NVIC tự động rút ngắn ISR cho vừa chu kỳ",
      "8%; ISR dài hơn chỉ làm LED sáng lâu hơn, không ảnh hưởng gì khác"
    ],
    "c": 1,
    "e": "Tải CPU = t_ISR / T = 40 / 500 = 8%. Khi t_ISR vượt T, CPU luôn bận trong ISR, sự kiện mới bị gộp (cờ chỉ ghi nhận một lần) → mất ngắt, main bị “bỏ đói”. Kết luận thiết kế: ISR phải ngắn, không chờ bận — đánh giá hệ quả của vi phạm quy tắc viết ISR.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G16",
    "h": 4,
    "q": "TICK = 10 ms, setTimer nạp duration/TICK theo phép chia nguyên và xóa cờ. ISR giảm bộ đếm dương, bật cờ khi về 0.\nTrong mô hình software timer ở mục A, việc GIẢM timer_counter và BẬT timer_flag được thực hiện ở đâu?",
    "a": [
      "Trong hàm setTimer() mỗi khi được gọi",
      "Trong vòng lặp while(1) của hàm main()",
      "Do NVIC tự động thực hiện bằng phần cứng",
      "Trong hàm timerRun(), được gọi từ callback ngắt timer phần cứng mỗi TICK"
    ],
    "c": 3,
    "e": "setTimer chỉ nạp giá trị ban đầu; timerRun trong ISR mới đếm lùi và bật cờ mỗi TICK; while(1) chỉ kiểm tra cờ và chạy task. Phân biệt rõ ba vai trò này là chìa khóa hiểu software timer.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G17",
    "h": 4,
    "q": "TICK = 10 ms, setTimer nạp duration/TICK theo phép chia nguyên và xóa cờ. ISR giảm bộ đếm dương, bật cờ khi về 0.\nDùng software timer để LED sáng 200 ms rồi tắt 800 ms, lặp lại liên tục. Chu kỳ, tần số và duty cycle của tín hiệu điều khiển LED lần lượt là:",
    "a": [
      "1 s; 1 Hz; 20%",
      "800 ms; 1.25 Hz; 25%",
      "1 s; 1 Hz; 80%",
      "200 ms; 5 Hz; 20%"
    ],
    "c": 0,
    "e": "T = T_ON + T_OFF = 200 + 800 = 1000 ms → f = 1 Hz; duty = T_ON / T = 200 / 1000 = 20%. Phương án 80% là tỉ lệ thời gian mức thấp. Câu hỏi liên kết software timer với khái niệm tín hiệu xung (chu kỳ – tần số – duty).",
    "p": 0,
    "img": ""
  },
  {
    "id": "G18",
    "h": 4,
    "q": "TICK = 10 ms, setTimer nạp duration/TICK theo phép chia nguyên và xóa cờ. ISR giảm bộ đếm dương, bật cờ khi về 0.\nVới mã nguồn ở mục A (TICK = 10 ms), lập trình viên gọi setTimer(3, 25). Thời gian thực tế cho tới khi timer_flag[3] bật là:",
    "a": [
      "25 ms",
      "30 ms",
      "20 ms",
      "2.5 ms"
    ],
    "c": 2,
    "e": "timer_counter[3] = 25 / 10 = 2 (chia nguyên, làm tròn xuống) → cờ bật sau 2 × 10 = 20 ms. Độ phân giải của software timer bằng TICK: mọi duration nên là bội số của TICK, nếu không sẽ bị sai lệch.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G19",
    "h": 4,
    "q": "TICK = 10 ms, setTimer nạp duration/TICK theo phép chia nguyên và xóa cờ. ISR giảm bộ đếm dương, bật cờ khi về 0.\nHai LED ban đầu đều TẮT tại t = 0. Timer 1 được đặt setTimer(1, 300) và mỗi khi hết giờ thì toggle LED_RED rồi nạp lại 300; timer 2 được đặt setTimer(2, 500), mỗi khi hết giờ thì toggle LED_GREEN rồi nạp lại 500. Lần ĐẦU TIÊN hai LED cùng đổi trạng thái tại thời điểm nào, và trạng thái hai LED ngay sau thời điểm đó?",
    "a": [
      "0.8 s; RED sáng, GREEN tắt",
      "1.5 s; cả hai đều sáng",
      "1.5 s; cả hai đều tắt",
      "3.0 s; cả hai đều tắt"
    ],
    "c": 1,
    "e": "Thời điểm trùng đầu tiên = BCNN(300, 500) = 1500 ms. Đến lúc đó RED đổi 1500/300 = 5 lần (lẻ → sáng), GREEN đổi 1500/500 = 3 lần (lẻ → sáng) → cả hai sáng. Câu hỏi thể hiện tính “độc lập” của các software timer và kỹ năng lần vết theo thời gian.",
    "p": 0,
    "img": ""
  },
  {
    "id": "G20",
    "h": 4,
    "q": "TICK = 10 ms, setTimer nạp duration/TICK theo phép chia nguyên và xóa cờ. ISR giảm bộ đếm dương, bật cờ khi về 0.\nĐể LED nhấp nháy với tần số 2 Hz và duty cycle 20% (tỉ lệ thời gian SÁNG), một sinh viên dùng máy trạng thái sau:\n\nswitch (status) {\n  case LED_ON:\n    \n    if (timer_flag[1] == 1) { turnOff(LED); status = LED_OFF; setTimer(1, X); }\n    break;\n  case LED_OFF:\n    \n    if (timer_flag[1] == 1) { turnOn(LED);  status = LED_ON;  setTimer(1, Y); }\n    break;\n}\nGiá trị (X, Y) đúng là:",
    "a": [
      "X = 100, Y = 400",
      "X = 200, Y = 800",
      "X = 250, Y = 250",
      "X = 400, Y = 100"
    ],
    "c": 3,
    "e": "T = 1 / 2 Hz = 500 ms; T_ON = 20% × 500 = 100 ms; T_OFF = 400 ms. Khi rời LED_ON, LED vừa được tắt và trạng thái mới là LED_OFF, nên X là thời gian TẮT = 400; tương tự Y là thời gian SÁNG = 100. Bẫy thường gặp là (100, 400): nhầm thời gian của trạng thái đang rời với trạng thái sắp vào. Cả hai giá trị là bội số của TICK = 10 ms.",
    "p": 0,
    "img": ""
  },
  {
    "id": "S1",
    "h": 5,
    "q": "Khi 3 tác vụ (A,3,3), (B,7,7) và (C,5,5) lần lượt được thêm vào một cooperative scheduler O(N), dữ liệu trong cấu trúc dữ liệu của nó (ví dụ một mảng) là gì?",
    "a": [
      "(A,3,3), (C,5,5), (B,7,7)",
      "(A,3,3), (B,7,7), (C,5,5)",
      "(A,3,3), (B,4,7), (C,2,5)",
      "Không có đáp án nào đúng"
    ],
    "c": 1,
    "e": "SCH_Add_Task() của bản O(N) chỉ nối thêm vào cuối: thứ tự trong mảng = thứ tự thêm vào Mỗi Delay là giá trị tuyệt đối - không bị biến đổi (c) là ý tưởng delta list, thuộc về bộ lập lịch O(1)",
    "p": 0,
    "img": ""
  },
  {
    "id": "S2",
    "h": 5,
    "q": "Khi 3 tác vụ (A,3,3), (B,7,7) và (C,5,5) lần lượt được thêm vào một cooperative scheduler O(N), dữ liệu trong cấu trúc dữ liệu là gì sau 1 TICK? Giả sử delay được cập nhật trong SCH_Update().",
    "a": [
      "(A,3,2), (B,7,6), (C,5,4)",
      "(A,2,3), (B,6,7), (C,4,5)",
      "(A,2,2), (B,6,6), (C,4,4)",
      "Không có đáp án nào đúng"
    ],
    "c": 1,
    "e": "SCH_Update() duyệt mọi tác vụ và giảm Delay đi 1 Period không bao giờ thay đổi (a) giảm nhầm trường; (c) giảm cả hai trường",
    "p": 0,
    "img": ""
  },
  {
    "id": "S3",
    "h": 5,
    "q": "Khi 3 tác vụ (A,3,3), (B,7,7) và (C,5,5) lần lượt được thêm vào một cooperative scheduler O(N), dữ liệu trong cấu trúc dữ liệu là gì sau 4 TICK? Giả sử delay được cập nhật trong SCH_Update().",
    "a": [
      "(A,0,3), (B,4,7), (C,5,7)",
      "(A,2,3), (B,3,7), (C,1,5)",
      "(A,3,3), (B,4,7), (C,2,5)",
      "Tất cả các đáp án trên"
    ],
    "c": 1,
    "e": "A về 0 ở tick 3, chạy, rồi được nạp lại chu kỳ 3 Tick 4: A 3->2, B 7-4 = 3, C 5-4 = 1",
    "p": 0,
    "img": ""
  },
  {
    "id": "S4",
    "h": 5,
    "q": "Khi 3 tác vụ (A,3,3), (B,7,7) và (C,5,5) lần lượt được thêm vào một cooperative scheduler O(N), dữ liệu trong cấu trúc dữ liệu là gì sau 6 TICK? Giả sử delay được cập nhật trong SCH_Update().",
    "a": [
      "(A,1,3), (B,2,7), (C,5,5)",
      "(A,3,1), (B,2,7), (C,0,5)",
      "(A,3,3), (B,1,7), (C,4,5)",
      "Không có đáp án nào đúng"
    ],
    "c": 2,
    "e": "A chạy ở tick 3 và 6 -> vừa được nạp lại 3 B: 7 - 6 = 1 C chạy ở tick 5, nạp lại 5, sang tick 6 -> 4",
    "p": 0,
    "img": ""
  },
  {
    "id": "S5",
    "h": 5,
    "q": "Khi 2 tác vụ (A,3,3) và (B,7,7) lần lượt được thêm vào một cooperative scheduler O(1), dữ liệu trong cấu trúc dữ liệu của nó (ví dụ một mảng) là gì sau 5 TICK?",
    "a": [
      "(A,1,3), (B,1,7)",
      "(A,2,3), (B,1,7)",
      "(B,4,7), (A,3,3)",
      "(B,1,7), (A,2,3)"
    ],
    "c": 0,
    "e": "Ban đầu: B đến hạn ở 7 = 3 + 4 -> (A,3,3), (B,4,7) t=3: A chạy; được chèn lại, đến hạn ở 6, trước B (đến hạn 7) B giờ chờ 1 tick sau A",
    "p": 0,
    "img": ""
  },
  {
    "id": "S6",
    "h": 5,
    "q": "Khi 2 tác vụ (A,3,3) và (B,7,7) lần lượt được thêm vào một cooperative scheduler O(1), dữ liệu trong cấu trúc dữ liệu của nó (ví dụ một mảng) là gì sau 12 TICK?",
    "a": [
      "(A,0,3), (B,0,7)",
      "(A,2,3), (B,2,7)",
      "(A,3,3), (B,2,7)",
      "(B,2,7), (A,1,3)"
    ],
    "c": 3,
    "e": "A vừa chạy ở 12 nên hẹn 15. B hẹn 14 nên delta của B là 2, của A là 1. Phương án C ứng với tick 9.",
    "p": 0,
    "img": ""
  },
  {
    "id": "S7",
    "h": 5,
    "q": "Khi 3 tác vụ (A,3,3), (B,7,7) và (C,5,5) lần lượt được thêm vào một cooperative scheduler O(1), dữ liệu trong cấu trúc dữ liệu của nó (ví dụ một mảng) là gì?",
    "a": [
      "(A,3,3), (B,4,5), (C,2,7)",
      "(A,3,3), (B,4,7), (C,1,5)",
      "(A,3,3), (C,2,5), (B,5,7)",
      "(A,3,3), (C,2,5), (B,2,7)"
    ],
    "c": 3,
    "e": "Thời điểm đến hạn: A 3, C 5, B 7 -> sắp xếp A, C, B Delay tương đối: 3, 5-3 = 2, 7-5 = 2 Chèn C vào trước B làm delay của B giảm từ 4 xuống 2",
    "p": 0,
    "img": ""
  },
  {
    "id": "S8",
    "h": 5,
    "q": "Khi 3 tác vụ (A,3,3), (B,7,7) và (C,5,5) lần lượt được thêm vào một cooperative scheduler O(1), dữ liệu trong cấu trúc dữ liệu của nó là gì sau khi A được thực thi lần đầu tiên?",
    "a": [
      "(C,2,5), (B,2,7), (A,1,3)",
      "(C,2,5), (A,1,3), (B,2,7)",
      "(C,2,5), (A,1,3), (B,1,7)",
      "Không có đáp án nào đúng"
    ],
    "c": 2,
    "e": "t=3: A chạy và bị lấy ra -> (C,2,5), (B,2,7) A được chèn lại sau 3 tick (đến hạn 6): 2 <= 3, 2 + 2 > 3 A có delay 3 - 2 = 1, B giảm còn 2 - 1 = 1",
    "p": 0,
    "img": ""
  },
  {
    "id": "S9",
    "h": 5,
    "q": "Khi 3 tác vụ (A,3,3), (B,7,7) và (C,5,5) lần lượt được thêm vào một cooperative scheduler O(1), dữ liệu trong cấu trúc dữ liệu của nó là gì sau 5 TICK?",
    "a": [
      "(C,1,5), (A,1,3), (B,1,7)",
      "(C,1,5), (A,0,3), (B,1,7)",
      "(C,1,5), (A,0,3), (B,0,7)",
      "(A,1,3), (B,1,7), (C,3,5)"
    ],
    "c": 3,
    "e": "C đến hạn ở tick 5, nên nó chạy trong tick 5 C được chèn lại cho tick 10: sau A (6) và B (7) Delay: A 1, B 1, C 10 - 7 = 3",
    "p": 0,
    "img": ""
  },
  {
    "id": "S10",
    "h": 5,
    "q": "Khi 3 tác vụ (A,3,3), (B,7,7) và (C,5,5) lần lượt được thêm vào một cooperative scheduler O(1), dữ liệu trong cấu trúc dữ liệu của nó là gì sau khi C được thực thi lần đầu tiên?",
    "a": [
      "(A,1,3), (B,1,7), (C,4,5)",
      "(A,1,3), (B,1,7), (C,3,5)",
      "(A,1,3), (B,1,7), (C,5,5)",
      "Không có đáp án nào đúng"
    ],
    "c": 1,
    "e": "C chạy lần đầu ở tick 5 - cùng thời điểm với câu 9 Delay tương đối của C = 10 - 7 = 3 (c) lưu chu kỳ thay cho delay tương đối",
    "p": 0,
    "img": ""
  },
  {
    "id": "S11",
    "h": 5,
    "q": "Với N tác vụ trong mảng, độ phức tạp thời gian của SCH_Update() mỗi tick trong bộ lập lịch O(N) là gì?",
    "a": [
      "O(N)",
      "O(1)",
      "O(log N)",
      "O(N²)"
    ],
    "c": 0,
    "e": "Vòng lặp duyệt mọi tác vụ ở mọi tick Điều này xảy ra cả khi không có tác vụ nào đến hạn Chi phí nằm bên trong ISR của timer",
    "p": 0,
    "img": ""
  },
  {
    "id": "S12",
    "h": 5,
    "q": "Trong bộ lập lịch O(1), trường Delay của phần tử thứ hai trong danh sách lưu gì?",
    "a": [
      "Số tick từ bây giờ đến khi nó chạy",
      "Chu kỳ của nó",
      "Số tick nó phải chờ sau khi phần tử thứ nhất chạy",
      "Số tick kể từ lần chạy trước"
    ],
    "c": 2,
    "e": "Mỗi Delay là tương đối so với phần tử đứng trước nó Chỉ Delay của phần tử đầu mới bằng 'số tick từ bây giờ' Thời điểm tuyệt đối = tổng các delay tính từ phần tử đầu",
    "p": 0,
    "img": ""
  },
  {
    "id": "S13",
    "h": 5,
    "q": "Khi chuyển từ bộ lập lịch O(N) sang O(1), hàm nào trở nên tốn kém hơn?",
    "a": [
      "SCH_Update()",
      "SCH_Init()",
      "Chính các hàm tác vụ",
      "SCH_Add_Task(): từ nối thêm O(1) -> chèn có sắp xếp O(N)"
    ],
    "c": 3,
    "e": "Công việc được chuyển đi, không bị loại bỏ Add phải duyệt danh sách để giữ thứ tự Lợi ích: việc duyệt chạy một lần mỗi lần chèn, bên ngoài ISR",
    "p": 0,
    "img": ""
  },
  {
    "id": "S14",
    "h": 5,
    "q": "Một bộ lập lịch O(N) có 50 tác vụ và tick 1 ms. ISR của hàm update thực hiện bao nhiêu lần kiểm tra tác vụ mỗi giây?",
    "a": [
      "50 000",
      "1 000",
      "50",
      "500 000"
    ],
    "c": 0,
    "e": "Tick 1 ms -> 1 000 tick mỗi giây 50 lần kiểm tra mỗi tick x 1 000 = 50 000 lần/s O(1) chỉ cần 1 000: một phần tử đầu mỗi tick",
    "p": 0,
    "img": ""
  },
  {
    "id": "S15",
    "h": 5,
    "q": "Một danh sách O(1) là (A,3,3), (C,2,5), (B,2,7) tại t = 0. B chạy lần đầu ở tick nào?",
    "a": [
      "2",
      "5",
      "7",
      "4"
    ],
    "c": 2,
    "e": "Thời điểm tuyệt đối = tổng dồn các delay A: 3, C: 3 + 2 = 5, B: 5 + 2 = 7 (a) đọc delay tương đối của B như thể là tuyệt đối",
    "p": 0,
    "img": ""
  },
  {
    "id": "S16",
    "h": 5,
    "q": "Danh sách O(1) là (A,3,3), (C,2,5), (B,2,7) tại t = 0. Thêm tác vụ (D,4,4). Danh sách mới là gì?",
    "a": [
      "(A,3,3), (D,1,4), (C,1,5), (B,2,7)",
      "(A,3,3), (C,2,5), (D,4,4), (B,2,7)",
      "(A,3,3), (D,1,4), (C,2,5), (B,2,7)",
      "(D,4,4), (A,3,3), (C,2,5), (B,2,7)"
    ],
    "c": 0,
    "e": "Duyệt: 3 <= 4, rồi 3 + 2 = 5 > 4 -> chèn trước C D có delay 4 - 3 = 1 C giờ chờ sau D: 2 - 1 = 1",
    "p": 0,
    "img": ""
  },
  {
    "id": "S17",
    "h": 5,
    "q": "Danh sách O(1) là (A,3,3), (C,2,5), (B,2,7) tại t = 0. Xóa tác vụ C. Danh sách mới là gì?",
    "a": [
      "(A,3,3), (B,2,7)",
      "(A,3,3), (B,7,7)",
      "(A,5,3), (B,2,7)",
      "(A,3,3), (B,4,7)"
    ],
    "c": 3,
    "e": "Delay của B là tương đối so với C B nhận lại delay của C: 2 + 2 = 4 B vẫn đến hạn ở 3 + 4 = 7",
    "p": 0,
    "img": ""
  },
  {
    "id": "S18",
    "h": 5,
    "q": "Vì sao SCH_Add_Task() trong bộ lập lịch O(1) nên trả về một ID duy nhất thay vì chỉ số mảng?",
    "a": [
      "ID tốn ít bộ nhớ hơn chỉ số",
      "Vị trí thay đổi mỗi khi có tác vụ được chèn hoặc xóa, nên chỉ số sẽ sớm trỏ sang tác vụ khác",
      "List trong Python không đánh chỉ số được",
      "ISR cần ID để giảm delay"
    ],
    "c": 1,
    "e": "Mỗi lần chèn có sắp xếp hay xóa đều dời các phần tử Bộ điều phối chèn lại tác vụ tuần hoàn sau mỗi lần chạy ID đi theo tác vụ; chỉ số thì không",
    "p": 0,
    "img": ""
  },
  {
    "id": "S19",
    "h": 5,
    "q": "Vì sao SCH_Update() chỉ bật RunMe thay vì gọi trực tiếp tác vụ đến hạn?",
    "a": [
      "Để tác vụ dài không chặn ngắt tick - tick vẫn được đếm",
      "Vì không thể gọi con trỏ hàm bên trong ISR",
      "Để SCH_Update() thành O(1)",
      "Vì FreeRTOS yêu cầu RunMe"
    ],
    "c": 0,
    "e": "Chạy tác vụ trong ISR sẽ chặn các tick tiếp theo Khi tách ra, tác vụ dài chỉ gây jitter, không làm mất tick (c) sai: update O(N) cũng chỉ bật RunMe",
    "p": 0,
    "img": ""
  },
  {
    "id": "S20",
    "h": 5,
    "q": "Phép chèn có sắp xếp dừng khi sum_delay + nxt.Delay > delay. Một sinh viên đổi > thành >=. Sau đó thêm lần lượt (A,3,3) và (B,3,3). Danh sách là gì?",
    "a": [
      "(A,3,3), (B,0,3)",
      "(A,3,3), (B,3,3)",
      "(B,3,3), (A,0,3)",
      "(B,0,3), (A,3,3)"
    ],
    "c": 2,
    "e": "Với >=, B dừng trước A (0 + 3 >= 3) Các tác vụ cùng thời điểm giờ chạy theo kiểu mới nhất trước (LIFO) Tác vụ tuần hoàn được chèn lại mỗi chu kỳ sẽ liên tục vượt lên trước các tác vụ cùng thời điểm -> thứ tự phụ thuộc lịch sử",
    "p": 0,
    "img": ""
  },
  {
    "id": "S21",
    "h": 5,
    "q": "Trong scheduler.c, SCH_Delete_Task() chỉ cộng Delay của tác vụ bị xóa vào phần tử đứng sau khi taskIndex != 0. Danh sách là (A,3,3), (C,2,5), (B,2,7) tại t = 0 và A bị xóa bằng đoạn mã này. C chạy lần đầu khi nào?",
    "a": [
      "Tick 5",
      "Tick 3",
      "Không bao giờ",
      "Tick 2"
    ],
    "c": 3,
    "e": "2 tick của C là tương đối so với A Không trao lại delay, danh sách thành (C,2,5), (B,2,7) C chạy ở 2 thay vì 5, B ở 4 thay vì 7 Cách sửa: luôn cộng delay vào phần tử đứng sau",
    "p": 0,
    "img": ""
  },
  {
    "id": "S22",
    "h": 5,
    "q": "Bộ lập lịch O(1) có SCH_Update() chỉ xét phần tử đầu (như trong scheduler.c). Danh sách (A,3,3), (C,2,5), (B,2,7). Lần chạy đầu tiên của A bắt đầu ở tick 3 và kéo dài 2,5 tick, nên ISR được gọi ở tick 4 và 5 trong lúc A đang chạy. C chạy lần đầu khi nào?",
    "a": [
      "Tick 7 - và mọi lần chạy sau cũng bị lệch 2 tick",
      "Ngay sau khi A chạy xong (khoảng 5,5)",
      "Đúng tick 5",
      "Tick 10"
    ],
    "c": 0,
    "e": "Trong lúc A chạy, phần tử đầu là A với Delay 0 Update không giảm được delay nào -> mất 2 tick O(1): A 3, C 7, A 8, B 9 (trôi lịch) O(N): A 3, C 5,5, A 6, B 7 (chỉ jitter)",
    "p": 0,
    "img": ""
  },
  {
    "id": "S23",
    "h": 5,
    "q": "Giả sử các task được phân đều pha. 40 tác vụ, tất cả có chu kỳ 10 tick. So sánh khối lượng công việc mỗi tick của hai bộ lập lịch. Phát biểu nào đúng?",
    "a": [
      "Bộ lập lịch O(1) làm ít việc hơn ở mọi khía cạnh",
      "O(1): 1 lần kiểm tra trong ISR, nhưng tối đa 4 lần chèn lại x 40 bước = 160 bước trong vòng lặp chính; O(N): 40 lần kiểm tra trong ISR",
      "Cả hai đều làm đúng 40 phép toán mỗi tick",
      "Bộ lập lịch O(1) làm nhiều việc hơn bên trong ISR"
    ],
    "c": 1,
    "e": "Chỉ đúng với giả thiết phân bố đều. 40/10 = 4 lượt trung bình, mỗi lần chèn có thể duyệt 40 phần tử. Nếu đồng pha, 40 lượt có thể dồn vào một tick.",
    "p": 0,
    "img": ""
  },
  {
    "id": "S24",
    "h": 5,
    "q": "Bạn muốn SCH_Add_Task() nhanh hơn O(N) mà vẫn tìm được tác vụ đến hạn kế tiếp trong O(1). Cấu trúc dữ liệu nào phù hợp nhất?",
    "a": [
      "Một mảng không sắp xếp",
      "Một delta list dạng singly linked list",
      "Một binary min-heap với khóa là thời điểm đến hạn tuyệt đối",
      "Một hash table với khóa là TaskID"
    ],
    "c": 2,
    "e": "Heap insert / remove-min: O(log N) ; phần tử nhỏ nhất ở gốc Lưu thời điểm đến hạn tuyệt đối và dùng một bộ đếm tick toàn cục Update: tăng bộ đếm, so sánh với gốc -> O(1) Cái giá: xóa một tác vụ bất kỳ cần bảng ánh xạ ID sang chỉ số; so sánh thời gian phải tính đến tràn số",
    "p": 0,
    "img": ""
  },
  {
    "id": "S25",
    "h": 5,
    "q": "Trên một MCU, mỗi lần kiểm tra tác vụ trong SCH_Update() O(N) tốn 2 µs, và tick là 1 ms. N lớn nhất là bao nhiêu để ISR của hàm update chiếm tối đa 10% CPU?",
    "a": [
      "500",
      "5",
      "100",
      "50"
    ],
    "c": 3,
    "e": "10% của 1 ms = 100 µs mỗi tick 100 µs / 2 µs mỗi tác vụ = 50 tác vụ Mỗi tác vụ thêm vào lại lấy bớt CPU của chính các tác vụ Chi phí update O(1) không phụ thuộc N",
    "p": 0,
    "img": ""
  },
  {
    "id": "S26",
    "h": 5,
    "q": "Trên ESP32-S3, SCH_Update() chạy trong callback của esp_timer và SCH_Dispatch_Tasks() chạy trong loop(). Phần nào phải được bảo vệ bằng critical section (vùng tới hạn)?",
    "a": [
      "Toàn bộ dispatcher, kể cả lời gọi tác vụ",
      "SCH_Update() và mọi thao tác thay đổi danh sách của Add / Delete (kể cả lần chèn lại trong Dispatch) - nhưng không phải lời gọi tác vụ",
      "Không cần gì: cooperative scheduler không bao giờ cần khóa",
      "Chỉ các hàm tác vụ"
    ],
    "c": 1,
    "e": "Hai ngữ cảnh này có thể chạy trên hai lõi khác nhau Một tick xảy ra giữa lúc dời phần tử có thể làm hỏng delta list Khóa cả lời gọi tác vụ sẽ chặn tick suốt thời gian tác vụ chạy",
    "p": 0,
    "img": ""
  },
  {
    "id": "L1",
    "h": 4,
    "q": "OFF kiểm tra hai if độc lập, hết giờ và nút đều chuyển ON, nạp 2 s. Nếu cùng đúng?",
    "a": [
      "OFF",
      "ON, nạp hai lần cùng giá trị",
      "ON trong 4 s",
      "Treo"
    ],
    "c": 1,
    "e": "Hai if cùng chạy. Có thể gộp điều kiện OR nếu cùng hành động và tiêu thụ cờ.",
    "p": 0,
    "img": ""
  },
  {
    "id": "L2",
    "h": 4,
    "q": "INIT chuyển thẳng OFF tối đa 3 s, chỉ nhận lần nhấn mới. Chuẩn bị gì?",
    "a": [
      "Nạp 2000 ms",
      "Giữ cờ nút cũ",
      "Chỉ đổi trạng thái",
      "Nạp 3000 ms và xóa cờ nút"
    ],
    "c": 3,
    "e": "Mọi lối vào OFF phải chuẩn bị timer và bỏ sự kiện cũ.",
    "p": 0,
    "img": ""
  },
  {
    "id": "L3",
    "h": 4,
    "q": "Quên xóa cờ sau khi dùng nút ở OFF nhưng ON vẫn xóa trước khi về OFF. Nhận xét?",
    "a": [
      "Có thể vẫn chạy nhưng nên xóa ngay",
      "Luôn treo",
      "Không thể vào ON",
      "Timer không hoạt động"
    ],
    "c": 0,
    "e": "Trạng thái bổ sung có thể đọc lại cờ chưa tiêu thụ.",
    "p": 0,
    "img": ""
  },
  {
    "id": "L4",
    "h": 4,
    "q": "Thêm nút tắt nhanh khi đang ON, giữ chức năng bật sớm khi OFF. Điều kiện rời ON?",
    "a": [
      "Hết 2 s và nhấn nút",
      "Chỉ khi nhả",
      "Chỉ khi hết 3 s",
      "Hết 2 s hoặc nhấn nút"
    ],
    "c": 3,
    "e": "Nạp 3 s khi vào OFF và xóa cờ nút. Mỗi lần nhấn chỉ tạo một sự kiện.",
    "p": 0,
    "img": ""
  },
  {
    "id": "L5",
    "h": 4,
    "q": "PAUSE sau 0,8 s của pha ON dài 2 s. Tiếp tục đúng thời gian còn lại với tick 10 ms cần bao nhiêu tick?",
    "a": [
      "200",
      "80",
      "20",
      "120"
    ],
    "c": 3,
    "e": "Lưu trạng thái và 1,2 s còn lại, vẫn quét nút trong PAUSE.",
    "p": 0,
    "img": ""
  },
  {
    "id": "L6",
    "h": 4,
    "q": "Giữ quá 2 s, đếm từ 0 khi xác nhận nhấn, tick 10 ms. Tick đầu thỏa?",
    "a": [
      "200",
      "201",
      "199",
      "20"
    ],
    "c": 1,
    "e": "Cần > 200. Chỉ phát một lần cho đến khi nhả.",
    "p": 0,
    "img": ""
  },
  {
    "id": "S27",
    "h": 5,
    "q": "Đầu delta bị kẹt ở 0 khi task dài chạy. Cách tránh mất tick mà ISR vẫn O(1)?",
    "a": [
      "Duyệt mọi task trong ISR",
      "ISR tăng pending, main lấy từng tick để chạy bù",
      "Tắt ngắt suốt task",
      "Chỉ dùng một cờ boolean"
    ],
    "c": 1,
    "e": "Bảo vệ thao tác lấy tick, tránh tràn. Đầu A chạy từ 3 tới 5,5 thì hai tick 4 và 5 được giữ. C hẹn 5 chạy khoảng 5,5 thay vì trôi tới 7.",
    "p": 0,
    "img": ""
  },
  {
    "id": "D1",
    "h": 1,
    "q": "Điểm phân biệt Harvard cổ điển với Von Neumann?",
    "a": [
      "Không dùng thanh ghi",
      "Một bus chung",
      "Tách bộ nhớ và bus lệnh, dữ liệu",
      "Không có lệnh nhảy"
    ],
    "c": 2,
    "e": "Harvard cho phép đường lệnh và dữ liệu hoạt động độc lập.",
    "p": 5,
    "img": ""
  },
  {
    "id": "D2",
    "h": 6,
    "q": "TIM2 72 MHz, PSC=7199, ARR=49. TICK?",
    "a": [
      "1 ms",
      "10 ms",
      "50 ms",
      "5 ms"
    ],
    "c": 3,
    "e": "7200 × 50 / 72000000 = 0,005 s.",
    "p": 38,
    "img": ""
  },
  {
    "id": "D3",
    "h": 2,
    "q": "PWM mode 1 tích cực cao, ARR=999. Duty 35% cần CCR bằng bao nhiêu?",
    "a": [
      "350",
      "349",
      "650",
      "3500"
    ],
    "c": 0,
    "e": "0,35 × 1000 = 350.",
    "p": 0,
    "img": ""
  },
  {
    "id": "D4",
    "h": 2,
    "q": "ADC 12 bit, Vref=3,3 V, mã 3072. Vin gần nhất?",
    "a": [
      "0,825 V",
      "1,650 V",
      "3,300 V",
      "2,476 V"
    ],
    "c": 3,
    "e": "3072 × 3,3 / 4095 ≈ 2,476 V.",
    "p": 0,
    "img": ""
  },
  {
    "id": "D5",
    "h": 3,
    "q": "UART 9600 baud, 8N1. Gửi 96 byte mất bao lâu?",
    "a": [
      "80 ms",
      "100 ms",
      "10 ms",
      "960 ms"
    ],
    "c": 1,
    "e": "96 × 10 bit / 9600 = 0,1 s.",
    "p": 0,
    "img": ""
  },
  {
    "id": "D6",
    "h": 3,
    "q": "SPI nghỉ HIGH, lấy mẫu cạnh xuống. Mode?",
    "a": [
      "2",
      "0",
      "1",
      "3"
    ],
    "c": 0,
    "e": "CPOL=1, lấy cạnh đầu nên CPHA=0.",
    "p": 19,
    "img": ""
  },
  {
    "id": "D7",
    "h": 3,
    "q": "Byte đọc I²C của địa chỉ 7 bit 0x48?",
    "a": [
      "0x91",
      "0x90",
      "0x48",
      "0x49"
    ],
    "c": 0,
    "e": "0x48 × 2 + 1 = 0x91.",
    "p": 22,
    "img": ""
  },
  {
    "id": "D8",
    "h": 4,
    "q": "Trong switch(status), status lưu gì?",
    "a": [
      "Thời gian còn lại",
      "Số lần nhấn",
      "Tần số CPU",
      "Trạng thái hiện tại"
    ],
    "c": 3,
    "e": "Giá trị status chọn case thực thi.",
    "p": 25,
    "img": ""
  },
  {
    "id": "D9",
    "h": 4,
    "q": "Ngắt 10 ms, counter=duration/10 chia nguyên. Đặt 255 ms tại biên tick, cờ bật sau bao lâu?",
    "a": [
      "255 ms",
      "250 ms",
      "260 ms",
      "25 ms"
    ],
    "c": 1,
    "e": "25 tick × 10 ms.",
    "p": 28,
    "img": ""
  },
  {
    "id": "D10",
    "h": 4,
    "q": "Thiết kế FSM cho đèn giao thông một hướng: Đỏ 5 s → Xanh 3 s → Vàng 2 s → quay lại Đỏ, lặp vô hạn. Thiết kế tối giản và đúng là:",
    "a": [
      "3 trạng thái, 1 timer: mỗi lần chuyển trạng thái nạp lại timer với thời lượng của trạng thái đích",
      "3 trạng thái, bắt buộc 3 timer riêng cho 3 màu",
      "1 trạng thái, 3 timer chạy song song",
      "3 trạng thái, không cần timer, dùng HAL_Delay() trong mỗi trạng thái"
    ],
    "c": 0,
    "e": "Ba màu là ba chế độ hoạt động → 3 trạng thái. Ba khoảng 5 s, 3 s, 2 s diễn ra nối tiếp, không chồng lên nhau, nên một timer là đủ: ví dụ chuyển Đỏ → Xanh thì status = XANH; setTimer1(3000);.\nB không sai về chức năng nhưng không tối giản. C không biểu diễn được thứ tự màu. D dùng HAL_Delay() làm chặn chương trình, không phản hồi được sự kiện khác.",
    "p": 0,
    "img": ""
  },
  {
    "id": "D11",
    "h": 4,
    "q": "Cho máy trạng thái như Hình 2. Thông số: trạng thái 0 kéo dài 3000 ms bằng timer1; ở trạng thái 1, BlinkLED() được thực hiện mỗi 200 ms bằng timer2 và trạng thái 1 kéo dài 5000 ms bằng timer3; trạng thái 2 chờ nút 2. Các câu lệnh nào là cần thiết và đủ cho phần TODO, ứng với phép chuyển 0 → 1, để TẤT CẢ các hoạt động và điều kiện chuyển ở trạng thái đích hoạt động đúng?\n\ncase 0:\n    if (timer1_flag == 1) {\n        // TODO\n    }\n    break;",
    "a": [
      "status = 1; setTimer2(200); setTimer3(5000);",
      "status = 1; setTimer3(5000);",
      "status = 1; setTimer1(3000); setTimer2(200);",
      "setTimer2(200); setTimer3(5000);"
    ],
    "c": 0,
    "e": "Trạng thái đích là 1. Trạng thái 1 dùng hai timer: timer2 cho vòng tự lặp BlinkLED() mỗi 200 ms và timer3 cho thời lượng 5000 ms (điều kiện chuyển 1 → 2). Nút 1 dùng cờ, không cần timer.\nDo đó cần: status = 1; setTimer2(200); setTimer3(5000);.\nB thiếu timer2 → BlinkLED() không chạy (hoặc chạy sai thời điểm do cờ cũ). C nạp timer1 của trạng thái nguồn và thiếu timer3 → không bao giờ sang trạng thái 2. D thiếu status = 1 → hệ thống vẫn ở trạng thái 0.",
    "p": 0,
    "img": "images/fsm/D11.webp"
  },
  {
    "id": "D12",
    "h": 4,
    "q": "Mỗi lượt ON đều setTimer(0,2000) ngay trước khi xét cờ. Main chạy rất nhanh. Hậu quả?",
    "a": [
      "Kẹt ON",
      "Tắt sau 2 s",
      "Đảo mỗi tick",
      "Tắt ngay"
    ],
    "c": 0,
    "e": "Mỗi lượt nạp lại bộ đếm và xóa cờ trước khi kiểm tra.",
    "p": 24,
    "img": ""
  },
  {
    "id": "D13",
    "h": 4,
    "q": "Cho máy trạng thái như Hình 1. Thông số: trạng thái 0 kéo dài 2000 ms bằng timer1; trạng thái 1 kéo dài 3000 ms bằng timer2; trạng thái 2 kéo dài 4000 ms bằng timer3. Tại t = 0 hệ thống ở trạng thái 0 và timer1 vừa được nạp; mọi phép chuyển được hiện thực đúng (mỗi lần vào trạng thái đều nạp timer của trạng thái đó), FSM phản hồi tức thời. Nút 1 được nhấn tại t = 1000 ms và tại t = 3500 ms. Hệ thống vào trạng thái 1 lần thứ 2 tại thời điểm nào?",
    "a": [
      "t = 7500 ms",
      "t = 5000 ms",
      "t = 9500 ms",
      "t = 7000 ms"
    ],
    "c": 2,
    "e": "t = 1000 · Nhấn nút 1 · 0 · 0 (bỏ qua – trạng thái 0 không nhận button1)\nt = 2000 · timer1 hết giờ · 0 · 1 (lần 1) – nạp timer2 = 3000 → hết giờ tại 5000\nt = 3500 · Nhấn nút 1 · 1 · 2 – nạp timer3 = 4000 → hết giờ tại 7500\nt = 5000 · timer2 bật cờ · 2 · 2 (bỏ qua – trạng thái 2 không kiểm tra timer2)\nt = 7500 · timer3 hết giờ · 2 · 0 – nạp timer1 = 2000 → hết giờ tại 9500\nt = 9500 · timer1 hết giờ · 0 · 1 (lần 2)\nHệ thống vào trạng thái 1 lần thứ 2 tại t = 9500 ms.\nA (7500) là thời điểm hệ thống về trạng thái 0, chưa phải vào trạng thái 1. B (5000) là thời điểm timer2 bật cờ — nhưng lúc đó hệ thống đã ở trạng thái 2 nên cờ này không có tác dụng. D (7000) là kết quả nếu bỏ qua lần nhấn nút tại 3500 ms (1 → 0 tại 5000, 0 → 1 tại 7000).",
    "p": 0,
    "img": "images/fsm/D13.webp"
  },
  {
    "id": "D14",
    "h": 5,
    "q": "SCH_Update đặt ở đâu trong mô hình chuẩn?",
    "a": [
      "ISR timer mỗi tick",
      "Chỉ khi khởi tạo",
      "Trong từng task LED",
      "Chỉ khi nhấn nút"
    ],
    "c": 0,
    "e": "Update cần nhịp đều, Dispatch ở main.",
    "p": 31,
    "img": ""
  },
  {
    "id": "D15",
    "h": 5,
    "q": "Khi 3 tác vụ (A,3,3), (B,7,7) và (C,5,5) lần lượt được thêm vào một cooperative scheduler O(N), dữ liệu trong cấu trúc dữ liệu là gì sau 4 TICK? Giả sử delay được cập nhật trong SCH_Update().",
    "a": [
      "(A,0,3), (B,4,7), (C,5,7)",
      "(A,2,3), (B,3,7), (C,1,5)",
      "(A,3,3), (B,4,7), (C,2,5)",
      "Tất cả các đáp án trên"
    ],
    "c": 1,
    "e": "A về 0 ở tick 3, chạy, rồi được nạp lại chu kỳ 3 Tick 4: A 3->2, B 7-4 = 3, C 5-4 = 1",
    "p": 0,
    "img": ""
  },
  {
    "id": "D16",
    "h": 5,
    "q": "Khi 3 tác vụ (A,3,3), (B,7,7) và (C,5,5) lần lượt được thêm vào một cooperative scheduler O(1), dữ liệu trong cấu trúc dữ liệu của nó (ví dụ một mảng) là gì?",
    "a": [
      "(A,3,3), (B,4,5), (C,2,7)",
      "(A,3,3), (B,4,7), (C,1,5)",
      "(A,3,3), (C,2,5), (B,5,7)",
      "(A,3,3), (C,2,5), (B,2,7)"
    ],
    "c": 3,
    "e": "Thời điểm đến hạn: A 3, C 5, B 7 -> sắp xếp A, C, B Delay tương đối: 3, 5-3 = 2, 7-5 = 2 Chèn C vào trước B làm delay của B giảm từ 4 xuống 2",
    "p": 0,
    "img": ""
  },
  {
    "id": "D17",
    "h": 5,
    "q": "Danh sách O(1) là (A,3,3), (C,2,5), (B,2,7) tại t = 0. Xóa tác vụ C. Danh sách mới là gì?",
    "a": [
      "(A,3,3), (B,2,7)",
      "(A,3,3), (B,7,7)",
      "(A,5,3), (B,2,7)",
      "(A,3,3), (B,4,7)"
    ],
    "c": 3,
    "e": "Delay của B là tương đối so với C B nhận lại delay của C: 2 + 2 = 4 B vẫn đến hạn ở 3 + 4 = 7",
    "p": 0,
    "img": ""
  },
  {
    "id": "D18",
    "h": 5,
    "q": "Khi 2 tác vụ (A,3,3) và (B,7,7) lần lượt được thêm vào một cooperative scheduler O(1), dữ liệu trong cấu trúc dữ liệu của nó (ví dụ một mảng) là gì sau 12 TICK?",
    "a": [
      "(A,0,3), (B,0,7)",
      "(A,2,3), (B,2,7)",
      "(A,3,3), (B,2,7)",
      "(B,2,7), (A,1,3)"
    ],
    "c": 3,
    "e": "A vừa chạy ở 12 nên hẹn 15. B hẹn 14 nên delta của B là 2, của A là 1. Phương án C ứng với tick 9.",
    "p": 0,
    "img": ""
  },
  {
    "id": "D19",
    "h": 5,
    "q": "Mảng A(2,4), B(1,3), C(5,0). Trong [0,10] tổng số lần và thứ tự ở 10?",
    "a": [
      "8, B rồi A",
      "8, A rồi B",
      "7, A rồi B",
      "9, chỉ B"
    ],
    "c": 1,
    "e": "A chạy 2,6,10. B chạy 1,4,7,10. C chạy 5. Tổng 8 lượt.",
    "p": 35,
    "img": ""
  },
  {
    "id": "D20",
    "h": 5,
    "q": "Trên một MCU, mỗi lần kiểm tra tác vụ trong SCH_Update() O(N) tốn 2 µs, và tick là 1 ms. N lớn nhất là bao nhiêu để ISR của hàm update chiếm tối đa 10% CPU?",
    "a": [
      "500",
      "5",
      "100",
      "50"
    ],
    "c": 3,
    "e": "10% của 1 ms = 100 µs mỗi tick 100 µs / 2 µs mỗi tác vụ = 50 tác vụ Mỗi tác vụ thêm vào lại lấy bớt CPU của chính các tác vụ Chi phí update O(1) không phụ thuộc N",
    "p": 0,
    "img": ""
  }
];
