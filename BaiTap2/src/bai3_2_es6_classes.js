/**
 * Bài 3.2: ES6 Classes - Hệ Thống Quản Lý Thư Viện
 * Tạo hệ thống quản lý sách trong thư viện
 */

/**
 * Class Book - Đại diện cho một cuốn sách
 */
class Book {
    /**
     * Constructor tạo một cuốn sách
     * @param {string} title - Tiêu đề sách
     * @param {string} author - Tác giả
     * @param {string} isbn - ISBN (mã số sách)
     */
    constructor(title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.isAvailable = true;
    }

    /**
     * Lấy thông tin chi tiết của sách
     * @returns {string} - Thông tin sách
     */
    getInfo() {
        const status = this.isAvailable ? 'Còn hàng' : 'Đã cho mượn';
        return `${this.title} - Tác giả: ${this.author} (ISBN: ${this.isbn}) - ${status}`;
    }

    /**
     * Mượn sách
     * @returns {boolean} - true nếu mượn thành công, false nếu sách không còn
     */
    borrow() {
        if (this.isAvailable) {
            this.isAvailable = false;
            return true;
        }
        return false;
    }

    /**
     * Trả sách
     * @returns {boolean} - true nếu trả thành công
     */
    return() {
        if (!this.isAvailable) {
            this.isAvailable = true;
            return true;
        }
        return false;
    }
}

/**
 * Class Library - Đại diện cho thư viện
 */
class Library {
    /**
     * Constructor tạo một thư viện
     * @param {string} name - Tên thư viện
     */
    constructor(name) {
        this.name = name;
        this.books = [];
    }

    /**
     * Thêm sách vào thư viện
     * @param {Book} book - Cuốn sách cần thêm
     * @returns {boolean} - true nếu thêm thành công
     */
    addBook(book) {
        if (!book || !(book instanceof Book)) {
            return false;
        }
        // Kiểm tra ISBN không trùng
        if (this.books.some(b => b.isbn === book.isbn)) {
            return false;
        }
        this.books.push(book);
        return true;
    }

    /**
     * Xóa sách khỏi thư viện theo ISBN
     * @param {string} isbn - ISBN của sách cần xóa
     * @returns {boolean} - true nếu xóa thành công
     */
    removeBook(isbn) {
        const index = this.books.findIndex(b => b.isbn === isbn);
        if (index !== -1) {
            this.books.splice(index, 1);
            return true;
        }
        return false;
    }

    /**
     * Tìm sách theo ISBN
     * @param {string} isbn - ISBN cần tìm
     * @returns {Book|null} - Cuốn sách nếu tìm thấy, null nếu không
     */
    findBook(isbn) {
        return this.books.find(b => b.isbn === isbn) || null;
    }

    /**
     * Lấy tất cả sách còn hàng
     * @returns {Array} - Array sách còn hàng
     */
    getAvailableBooks() {
        return this.books.filter(b => b.isAvailable);
    }

    /**
     * Lấy tất cả sách đã cho mượn
     * @returns {Array} - Array sách đã cho mượn
     */
    getBorrowedBooks() {
        return this.books.filter(b => !b.isAvailable);
    }

    /**
     * Lấy tổng số sách trong thư viện
     * @returns {number} - Tổng số sách
     */
    getTotalBooks() {
        return this.books.length;
    }

    /**
     * Lấy tổng sách còn hàng
     * @returns {number} - Tổng sách còn hàng
     */
    getAvailableCount() {
        return this.getAvailableBooks().length;
    }
}

/**
 * Class Member - Đại diện cho thành viên thư viện
 */
class Member {
    /**
     * Constructor tạo một thành viên
     * @param {string} name - Tên thành viên
     * @param {string} memberId - ID thành viên
     */
    constructor(name, memberId) {
        this.name = name;
        this.memberId = memberId;
        this.borrowedBooks = [];
    }

    /**
     * Mượn sách từ thư viện
     * @param {Book} book - Cuốn sách muốn mượn
     * @returns {boolean} - true nếu mượn thành công
     */
    borrowBook(book) {
        if (!book || !(book instanceof Book)) {
            return false;
        }
        if (book.borrow()) {
            this.borrowedBooks.push(book);
            return true;
        }
        return false;
    }

    /**
     * Trả sách cho thư viện
     * @param {string} isbn - ISBN của sách muốn trả
     * @returns {boolean} - true nếu trả thành công
     */
    returnBook(isbn) {
        const index = this.borrowedBooks.findIndex(b => b.isbn === isbn);
        if (index !== -1) {
            const book = this.borrowedBooks[index];
            if (book.return()) {
                this.borrowedBooks.splice(index, 1);
                return true;
            }
        }
        return false;
    }

    /**
     * Lấy danh sách sách đang mượn
     * @returns {Array} - Array sách đang mượn (copy)
     */
    getBorrowedBooks() {
        return [...this.borrowedBooks];
    }

    /**
     * Lấy thông tin về sách đang mượn
     * @returns {Array} - Array thông tin sách
     */
    getBorrowedBooksInfo() {
        return this.borrowedBooks.map(b => b.getInfo());
    }

    /**
     * Lấy số lượng sách đang mượn
     * @returns {number} - Số sách đang mượn
     */
    getBorrowedCount() {
        return this.borrowedBooks.length;
    }
}

module.exports = {
    Book,
    Library,
    Member
};
