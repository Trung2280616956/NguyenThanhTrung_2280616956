/**
 * Unit Tests cho Bài 3.2: ES6 Classes - Hệ Thống Quản Lý Thư Viện
 */
const { Book, Library, Member } = require('../src/bai3_2_es6_classes');

describe('Bài 3.2: ES6 Classes - Hệ Thống Thư Viện', () => {
    describe('Book Class', () => {
        test('Tạo Book instance với properties đúng', () => {
            const book = new Book('Lập Trình JavaScript', 'Kyle Simpson', 'ISBN001');
            expect(book.title).toBe('Lập Trình JavaScript');
            expect(book.author).toBe('Kyle Simpson');
            expect(book.isbn).toBe('ISBN001');
        });

        test('Book mới có isAvailable = true', () => {
            const book = new Book('Clean Code', 'Robert C. Martin', 'ISBN002');
            expect(book.isAvailable).toBe(true);
        });

        test('getInfo() trả về thông tin đúng khi sách còn hàng', () => {
            const book = new Book('Design Patterns', 'Gang of Four', 'ISBN003');
            expect(book.getInfo()).toBe('Design Patterns - Tác giả: Gang of Four (ISBN: ISBN003) - Còn hàng');
        });

        test('borrow() trả về true khi sách còn hàng', () => {
            const book = new Book('JavaScript Async', 'Kyle Simpson', 'ISBN004');
            expect(book.borrow()).toBe(true);
            expect(book.isAvailable).toBe(false);
        });

        test('borrow() trả về false khi sách đã cho mượn', () => {
            const book = new Book('Web APIs', 'Kyle Simpson', 'ISBN005');
            book.borrow();
            expect(book.borrow()).toBe(false);
        });

        test('return() trả về true khi sách đã cho mượn', () => {
            const book = new Book('Node.js Design', 'Mario Casciaro', 'ISBN006');
            book.borrow();
            expect(book.return()).toBe(true);
            expect(book.isAvailable).toBe(true);
        });

        test('return() trả về false khi sách chưa được mượn', () => {
            const book = new Book('Express in Action', 'Evan Hahn', 'ISBN007');
            expect(book.return()).toBe(false);
        });

        test('getInfo() trả về thông tin đúng khi sách đã cho mượn', () => {
            const book = new Book('Vue.js Guide', 'Evan You', 'ISBN008');
            book.borrow();
            expect(book.getInfo()).toBe('Vue.js Guide - Tác giả: Evan You (ISBN: ISBN008) - Đã cho mượn');
        });

        test('Có thể mượn và trả sách nhiều lần', () => {
            const book = new Book('React Book', 'Dan Abramov', 'ISBN009');
            
            book.borrow();
            expect(book.isAvailable).toBe(false);
            
            book.return();
            expect(book.isAvailable).toBe(true);
            
            book.borrow();
            expect(book.isAvailable).toBe(false);
        });
    });

    describe('Library Class', () => {
        let library;

        beforeEach(() => {
            library = new Library('Thư Viện Bách Khoa');
        });

        test('Tạo Library instance với properties đúng', () => {
            expect(library.name).toBe('Thư Viện Bách Khoa');
            expect(library.books).toEqual([]);
        });

        test('addBook() thêm sách thành công', () => {
            const book = new Book('JavaScript', 'Kyle Simpson', 'ISBN001');
            expect(library.addBook(book)).toBe(true);
            expect(library.books.length).toBe(1);
        });

        test('addBook() không thêm sách không hợp lệ', () => {
            expect(library.addBook(null)).toBe(false);
            expect(library.addBook(undefined)).toBe(false);
            expect(library.addBook('không phải book')).toBe(false);
            expect(library.books.length).toBe(0);
        });

        test('addBook() không thêm ISBN trùng', () => {
            const book1 = new Book('Sách 1', 'Tác giả 1', 'ISBN001');
            const book2 = new Book('Sách 2', 'Tác giả 2', 'ISBN001');
            
            library.addBook(book1);
            expect(library.addBook(book2)).toBe(false);
            expect(library.books.length).toBe(1);
        });

        test('removeBook() xóa sách thành công', () => {
            const book = new Book('Sách', 'Tác giả', 'ISBN001');
            library.addBook(book);
            expect(library.removeBook('ISBN001')).toBe(true);
            expect(library.books.length).toBe(0);
        });

        test('removeBook() trả về false khi không tìm thấy ISBN', () => {
            expect(library.removeBook('ISBN001')).toBe(false);
        });

        test('findBook() tìm sách theo ISBN', () => {
            const book = new Book('JavaScript Guide', 'Kyle Simpson', 'ISBN002');
            library.addBook(book);
            
            const found = library.findBook('ISBN002');
            expect(found).toBe(book);
            expect(found.title).toBe('JavaScript Guide');
        });

        test('findBook() trả về null khi không tìm thấy', () => {
            expect(library.findBook('ISBN999')).toBe(null);
        });

        test('getAvailableBooks() trả về sách còn hàng', () => {
            const book1 = new Book('Sách 1', 'Tác giả 1', 'ISBN001');
            const book2 = new Book('Sách 2', 'Tác giả 2', 'ISBN002');
            const book3 = new Book('Sách 3', 'Tác giả 3', 'ISBN003');
            
            library.addBook(book1);
            library.addBook(book2);
            library.addBook(book3);
            
            book2.borrow();
            
            const available = library.getAvailableBooks();
            expect(available.length).toBe(2);
            expect(available).toContain(book1);
            expect(available).toContain(book3);
            expect(available).not.toContain(book2);
        });

        test('getBorrowedBooks() trả về sách đã cho mượn', () => {
            const book1 = new Book('Sách 1', 'Tác giả 1', 'ISBN001');
            const book2 = new Book('Sách 2', 'Tác giả 2', 'ISBN002');
            
            library.addBook(book1);
            library.addBook(book2);
            book1.borrow();
            
            const borrowed = library.getBorrowedBooks();
            expect(borrowed.length).toBe(1);
            expect(borrowed).toContain(book1);
        });

        test('getTotalBooks() trả về tổng số sách', () => {
            expect(library.getTotalBooks()).toBe(0);
            
            library.addBook(new Book('Sách 1', 'Tác giả 1', 'ISBN001'));
            expect(library.getTotalBooks()).toBe(1);
            
            library.addBook(new Book('Sách 2', 'Tác giả 2', 'ISBN002'));
            expect(library.getTotalBooks()).toBe(2);
        });

        test('getAvailableCount() trả về số sách còn hàng', () => {
            const book1 = new Book('Sách 1', 'Tác giả 1', 'ISBN001');
            const book2 = new Book('Sách 2', 'Tác giả 2', 'ISBN002');
            const book3 = new Book('Sách 3', 'Tác giả 3', 'ISBN003');
            
            library.addBook(book1);
            library.addBook(book2);
            library.addBook(book3);
            
            expect(library.getAvailableCount()).toBe(3);
            
            book1.borrow();
            expect(library.getAvailableCount()).toBe(2);
            
            book2.borrow();
            expect(library.getAvailableCount()).toBe(1);
        });
    });

    describe('Member Class', () => {
        let member;

        beforeEach(() => {
            member = new Member('Nguyễn Văn A', 'MV001');
        });

        test('Tạo Member instance với properties đúng', () => {
            expect(member.name).toBe('Nguyễn Văn A');
            expect(member.memberId).toBe('MV001');
            expect(member.borrowedBooks).toEqual([]);
        });

        test('borrowBook() mượn sách thành công', () => {
            const book = new Book('JavaScript', 'Kyle Simpson', 'ISBN001');
            expect(member.borrowBook(book)).toBe(true);
            expect(member.borrowedBooks.length).toBe(1);
            expect(book.isAvailable).toBe(false);
        });

        test('borrowBook() không mượn sách không hợp lệ', () => {
            expect(member.borrowBook(null)).toBe(false);
            expect(member.borrowBook('không phải book')).toBe(false);
            expect(member.borrowedBooks.length).toBe(0);
        });

        test('borrowBook() không mượn sách đã cho mượn', () => {
            const book = new Book('React', 'Facebook', 'ISBN002');
            member.borrowBook(book);
            
            expect(member.borrowBook(book)).toBe(false);
            expect(member.borrowedBooks.length).toBe(1);
        });

        test('returnBook() trả sách thành công', () => {
            const book = new Book('Vue', 'Evan You', 'ISBN003');
            member.borrowBook(book);
            
            expect(member.returnBook('ISBN003')).toBe(true);
            expect(member.borrowedBooks.length).toBe(0);
            expect(book.isAvailable).toBe(true);
        });

        test('returnBook() trả về false khi không tìm thấy sách', () => {
            expect(member.returnBook('ISBN999')).toBe(false);
        });

        test('getBorrowedBooks() trả về danh sách sách đang mượn', () => {
            const book1 = new Book('Sách 1', 'Tác giả 1', 'ISBN001');
            const book2 = new Book('Sách 2', 'Tác giả 2', 'ISBN002');
            
            member.borrowBook(book1);
            member.borrowBook(book2);
            
            const borrowed = member.getBorrowedBooks();
            expect(borrowed.length).toBe(2);
            expect(borrowed).toContain(book1);
            expect(borrowed).toContain(book2);
        });

        test('getBorrowedBooksInfo() trả về thông tin sách đang mượn', () => {
            const book = new Book('JavaScript Async', 'Kyle Simpson', 'ISBN004');
            member.borrowBook(book);
            
            const info = member.getBorrowedBooksInfo();
            expect(info.length).toBe(1);
            expect(info[0]).toContain('JavaScript Async');
            expect(info[0]).toContain('Kyle Simpson');
            expect(info[0]).toContain('Đã cho mượn');
        });

        test('getBorrowedCount() trả về số sách đang mượn', () => {
            expect(member.getBorrowedCount()).toBe(0);
            
            const book1 = new Book('Sách 1', 'Tác giả 1', 'ISBN001');
            const book2 = new Book('Sách 2', 'Tác giả 2', 'ISBN002');
            
            member.borrowBook(book1);
            expect(member.getBorrowedCount()).toBe(1);
            
            member.borrowBook(book2);
            expect(member.getBorrowedCount()).toBe(2);
            
            member.returnBook('ISBN001');
            expect(member.getBorrowedCount()).toBe(1);
        });
    });

    describe('Tích hợp Library - Member', () => {
        let library, member;

        beforeEach(() => {
            library = new Library('Thư Viện Quốc Gia');
            member = new Member('Trần Thị B', 'MV002');
        });

        test('Member mượn sách từ Library', () => {
            const book = new Book('Python 101', 'Guido van Rossum', 'ISBN001');
            library.addBook(book);
            
            expect(member.borrowBook(book)).toBe(true);
            expect(library.getAvailableCount()).toBe(0);
            expect(member.getBorrowedCount()).toBe(1);
        });

        test('Member trả sách cho Library', () => {
            const book = new Book('Java Advanced', 'James Gosling', 'ISBN002');
            library.addBook(book);
            member.borrowBook(book);
            
            expect(member.returnBook('ISBN002')).toBe(true);
            expect(library.getAvailableCount()).toBe(1);
            expect(member.getBorrowedCount()).toBe(0);
        });

        test('Nhiều members mượn các sách khác nhau', () => {
            const member1 = new Member('Người 1', 'MV001');
            const member2 = new Member('Người 2', 'MV002');
            
            const book1 = new Book('Sách 1', 'Tác giả 1', 'ISBN001');
            const book2 = new Book('Sách 2', 'Tác giả 2', 'ISBN002');
            
            library.addBook(book1);
            library.addBook(book2);
            
            member1.borrowBook(book1);
            member2.borrowBook(book2);
            
            expect(member1.getBorrowedCount()).toBe(1);
            expect(member2.getBorrowedCount()).toBe(1);
            expect(library.getAvailableCount()).toBe(0);
        });

        test('Member không thể mượn sách đã cho mượn', () => {
            const member1 = new Member('Người 1', 'MV001');
            const member2 = new Member('Người 2', 'MV002');
            
            const book = new Book('Sách hot', 'Tác giả nổi tiếng', 'ISBN003');
            library.addBook(book);
            
            expect(member1.borrowBook(book)).toBe(true);
            expect(member2.borrowBook(book)).toBe(false);
        });

        test('Sách được trả về có thể được mượn lại', () => {
            const member1 = new Member('Người 1', 'MV001');
            const member2 = new Member('Người 2', 'MV002');
            
            const book = new Book('Sách', 'Tác giả', 'ISBN004');
            library.addBook(book);
            
            member1.borrowBook(book);
            expect(library.getAvailableCount()).toBe(0);
            
            member1.returnBook('ISBN004');
            expect(library.getAvailableCount()).toBe(1);
            
            expect(member2.borrowBook(book)).toBe(true);
            expect(library.getAvailableCount()).toBe(0);
        });
    });

    describe('Edge Cases', () => {
        test('Book với tên có ký tự đặc biệt', () => {
            const book = new Book("O'Reilly's Guide & Tips", "O'Brien", "ISBN's-001");
            expect(book.getInfo()).toContain("O'Reilly's Guide & Tips");
        });

        test('Library có thể lưu giữ nhiều sách', () => {
            const library = new Library('Thư Viện Lớn');
            for (let i = 0; i < 100; i++) {
                library.addBook(new Book(`Sách ${i}`, `Tác giả ${i}`, `ISBN${i.toString().padStart(3, '0')}`));
            }
            expect(library.getTotalBooks()).toBe(100);
            expect(library.getAvailableCount()).toBe(100);
        });

        test('Member có thể mượn nhiều sách', () => {
            const member = new Member('Bạn đọc', 'MV001');
            const library = new Library('Thư Viện');
            
            for (let i = 0; i < 10; i++) {
                const book = new Book(`Sách ${i}`, `Tác giả ${i}`, `ISBN${i}`);
                library.addBook(book);
                member.borrowBook(book);
            }
            
            expect(member.getBorrowedCount()).toBe(10);
            expect(library.getAvailableCount()).toBe(0);
        });

        test('Member mượn, trả, mượn cùng sách', () => {
            const member = new Member('Người', 'MV001');
            const book = new Book('Sách yêu thích', 'Tác giả', 'ISBN005');
            
            member.borrowBook(book);
            expect(member.getBorrowedCount()).toBe(1);
            
            member.returnBook('ISBN005');
            expect(member.getBorrowedCount()).toBe(0);
            
            member.borrowBook(book);
            expect(member.getBorrowedCount()).toBe(1);
        });

        test('removeBook() không ảnh hưởng đến sách đã mượn', () => {
            const library = new Library('Thư Viện');
            const member = new Member('Bạn đọc', 'MV001');
            const book = new Book('Sách', 'Tác giả', 'ISBN001');
            
            library.addBook(book);
            member.borrowBook(book);
            library.removeBook('ISBN001');
            
            expect(member.getBorrowedCount()).toBe(1);
            expect(book.isAvailable).toBe(false);
        });
    });

    describe('State Management', () => {
        test('Library state khôngbị ảnh hưởng bởi book changes', () => {
            const library = new Library('Thư Viện');
            const book = new Book('Sách', 'Tác giả', 'ISBN001');
            
            library.addBook(book);
            expect(library.getAvailableCount()).toBe(1);
            
            book.borrow();
            expect(library.getAvailableCount()).toBe(0);
            
            book.return();
            expect(library.getAvailableCount()).toBe(1);
        });

        test('Member không thể thay đổi borrowedBooks trực tiếp', () => {
            const member = new Member('Người', 'MV001');
            const book = new Book('Sách', 'Tác giả', 'ISBN001');
            
            member.borrowBook(book);
            const borrowed = member.getBorrowedBooks();
            borrowed.push(new Book('Sách lạ', 'Tác giả lạ', 'ISBN999'));
            
            expect(member.getBorrowedCount()).toBe(1);
        });

        test('findBook() không ảnh hưởng đến trạng thái Library', () => {
            const library = new Library('Thư Viện');
            const book = new Book('Sách', 'Tác giả', 'ISBN001');
            
            library.addBook(book);
            const found = library.findBook('ISBN001');
            found.borrow();
            
            expect(library.getAvailableCount()).toBe(0);
        });
    });
});
