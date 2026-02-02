const MAX_ATTEMPTS = 3;
let isLoginSuccess = false;

for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    let loginUsername = prompt("Tài khoản:");
    let loginPassword = prompt("Mật khẩu:");

    if (!loginUsername || !loginPassword) {
        console.log("Không được bỏ trống!");
        continue;
    }

    loginUsername = loginUsername.toLowerCase();
    loginPassword = Number(loginPassword);

    if (Number.isNaN(loginPassword)) {
        console.log("Mật khẩu phải là số!");
        continue;
    }

    if (loginUsername === "admin" && loginPassword === 12345) {
        console.log("Đăng nhập thành công!");
        isLoginSuccess = true;
        break;
    } else {
        console.log(`Sai tài khoản hoặc mật khẩu! Còn ${MAX_ATTEMPTS - attempt} lần`);
    }
}

if (!isLoginSuccess) {
    console.log("Tài khoản đã bị khóa!");
} else {
        let choice;

    do {
        console.log(`
1. Phân loại mã số sách
2. Thiết kế bản đồ kho
3. Dự toán phí bảo trì
4. Tìm mã số sách may mắn
5. Thoát
        `);

        choice = Number(prompt("Chọn chức năng (1-5):"));

        switch (choice) {
            case 1: {
                let totalBooks = 0;
                let scienceBooks = 0;
                let artBooks = 0;

                while (true) {
                    let bookCode = Number(prompt("Nhập mã sách (0 để kết thúc):"));

                    if (bookCode === 0) break;
                    if (!Number.isInteger(bookCode) || bookCode < 0) {
                        console.log("Mã sách không hợp lệ!");
                        continue;
                    }

                    totalBooks++;
                    bookCode % 2 === 0 ? scienceBooks++ : artBooks++;
                }

                console.log("Tổng:", totalBooks);
                console.log("Khoa học:", scienceBooks);
                console.log("Nghệ thuật:", artBooks);
                break;
            }

            case 2: {
                let rows = Number(prompt("Nhập số hàng:"));
                let cols = Number(prompt("Nhập số cột:"));

                if (!Number.isInteger(rows) || !Number.isInteger(cols) || rows <= 0 || cols <= 0) {
                    console.log("Hàng và cột phải là số nguyên dương!");
                    break;
                }

                for (let i = 1; i <= rows; i++) {
                    let line = "";
                    for (let j = 1; j <= cols; j++) {
                        if (i === j) {
                            line += `[${i}-${j}](Kệ ưu tiên) `;
                        } else {
                            line += `[${i}-${j}] `;
                        }
                    }
                    console.log(line);
                }
                break;
            }

            case 3: {
                let totalBooks = Number(prompt("Nhập số lượng sách:"));
                let baseCost = Number(prompt("Phí bảo trì gốc cho 1 cuốn:"));
                let years = Number(prompt("Số năm dự toán:"));

                if (
                    totalBooks <= 0 ||
                    baseCost <= 0 ||
                    years <= 0 ||
                    !Number.isInteger(years)
                ) {
                    console.log("Dữ liệu nhập không hợp lệ!");
                    break;
                }

                let currentCost = baseCost;

                for (let year = 1; year <= years; year++) {
                    let totalCost = totalBooks * currentCost;
                    console.log(
                        `Năm ${year}: Đơn giá = ${currentCost.toFixed(2)} | Tổng phí = ${totalCost.toFixed(2)}`
                    );
                    currentCost *= 1.1; // tăng 10% mỗi năm
                }
                break;
            }

            case 4: {
                let N = Number(prompt("Nhập số giới hạn N:"));

                if (!Number.isInteger(N) || N <= 0) {
                    console.log("N phải là số nguyên dương!");
                    break;
                }

                let count = 0;
                let result = "";

                for (let i = 1; i <= N; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        result += i + " ";
                        count++;
                    }
                }

                console.log("Mã sách may mắn:", result);
                console.log("Tổng số mã tìm được:", count);
                break;
            }

            case 5:
                console.log("Hệ thống đang đăng xuất...");
                break;

            default:
                console.log("Lựa chọn không hợp lệ!");
        }

    } while (choice !== 5);
}
