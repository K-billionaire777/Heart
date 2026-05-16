import type { ChallengeCategory } from '../types';

type TaskPool = Record<ChallengeCategory, string[]>;

export const DAILY_TASK_POOL: TaskPool = {
  gratitude: [
    'Viết ra 3 điều bạn biết ơn hôm nay',
    'Gửi lời cảm ơn đến một người đã giúp đỡ bạn',
    'Chụp ảnh một điều khiến bạn mỉm cười hôm nay',
    'Viết một lá thư cảm ơn cho chính mình',
    'Ghi lại khoảnh khắc đẹp nhất trong ngày',
    'Liệt kê 5 điều nhỏ bé khiến bạn hạnh phúc',
    'Nghĩ về một người bạn biết ơn và viết về họ',
    'Cảm ơn cơ thể bạn vì đã khỏe mạnh hôm nay',
    'Viết về một thử thách đã dạy bạn điều gì đó',
    'Ghi nhận một điều tốt đẹp đến bất ngờ',
    'Chia sẻ lời cảm ơn với thiên nhiên xung quanh',
    'Viết về một kỷ niệm khiến bạn ấm lòng',
  ],
  positivity: [
    'Viết ra 3 điều tốt đẹp đã xảy ra hôm nay',
    'Khen ngợi một người xa lạ (bằng lời nói hoặc tin nhắn)',
    'Tìm một điều tích cực trong một tình huống khó khăn',
    'Mỉm cười với 3 người bạn gặp hôm nay',
    'Viết ra một lời khẳng định tích cực về bản thân',
    'Ghi lại một hành động tử tế bạn đã làm hoặc nhận được',
    'Nhìn vào gương và nói 3 điều bạn thích về bản thân',
    'Chia sẻ một câu chuyện tích cực với bạn bè',
    'Viết ra mục tiêu khiến bạn hào hứng nhất',
    'Ghi nhận một tiến bộ nhỏ bạn đã đạt được',
    'Tìm một bài hát khiến bạn vui và nghe nó',
    'Liệt kê những người luôn ủng hộ bạn',
  ],
  luck: [
    'Chụp ảnh một "điều may mắn" bạn bắt gặp hôm nay',
    'Viết về một sự trùng hợp thú vị đã xảy ra',
    'Ghi lại một cơ hội bất ngờ đến với bạn',
    'Tìm một đồng xu hoặc vật nhỏ tượng trưng cho may mắn',
    'Viết về lần bạn "thoát hiểm" trong gang tấc',
    'Ghi nhận một điều ước đã thành hiện thực',
    'Chia sẻ về một người đã mang may mắn đến cho bạn',
    'Viết về một giấc mơ mà bạn tin là điềm lành',
    'Tìm thấy vẻ đẹp trong một điều bình thường',
    'Ghi lại khoảnh khắc bạn cảm thấy "đúng thời điểm"',
    'Viết về một lá bài tarot hoặc điềm báo đã ứng nghiệm',
    'Liệt kê những dấu hiệu vũ trụ đang ủng hộ bạn',
  ],
};
