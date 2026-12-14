// Lấy tất cả bài tập trên LMS
var assignments = $(".modtype_assign");

console.log("Tổng số bài tập:", assignments.length);

// In ra bài tập thứ 5
if (assignments.length >= 5) {
    var fifthAssignment = assignments.eq(4);

    var name = fifthAssignment.find(".instancename").first().text().trim();

    console.log("BÀI NỘP THỨ 5:");
    console.log(name);
} else {
    console.log("LMS không có đủ 5 bài tập.");
}

// Hàm lấy deadline từ nội dung HTML của bài tập
function getDeadline(element) {
    var text = $(element).text();

    // Tìm nội dung bắt đầu bằng Due: hoặc Deadline:
    var match = text.match(
        /(?:Due|Deadline|Hạn nộp)\s*:\s*([^\n\r]+)/i
    );

    if (match) {
        return match[1].trim();
    }

    // Thử tìm trong các vùng chứa thông tin ngày hạn nộp
    var dateText = $(element).find(
        ".activity-dates, .activity-information"
    ).text();

    var dateMatch = dateText.match(
        /(?:Due|Deadline|Hạn nộp)\s*:\s*([^\n\r]+)/i
    );

    return dateMatch ? dateMatch[1].trim()
                     : "Không tìm thấy deadline";
}

// Lấy danh sách các chủ đề
var sections = $(".course-content li.section");

if (sections.length === 0) {
    sections = $(".course-content .course-section");
}

var results = [];

sections.each(function(index, section) {

    var topic = $(section).find(
        ".sectionname, .section-title"
    ).first().text().trim();

    if (!topic) {
        topic = "Chủ đề " + (index + 1);
    }

    // Lấy các bài tập thuộc chủ đề hiện tại
    var topicAssignments = $(section).find(".modtype_assign");

    if (topicAssignments.length === 0) {

        results.push({
            "Chủ đề": topic,
            "Bài tập": "Không có bài tập",
            "Deadline": "Không có"
        });

    } else {

        topicAssignments.each(function(i, assignment) {

            var name = $(assignment)
                .find(".instancename")
                .first()
                .text()
                .trim();

            var deadline = getDeadline(assignment);

            results.push({
                "Chủ đề": topic,
                "Bài tập": name,
                "Deadline": deadline
            });

        });
    }
});

// Hiển thị kết quả
console.log("DANH SÁCH CHỦ ĐỀ VÀ BÀI TẬP");

console.table(results);