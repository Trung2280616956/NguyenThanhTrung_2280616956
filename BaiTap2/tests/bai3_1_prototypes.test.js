/**
 * Unit Tests cho Bài 3.1: Prototypes
 */
const { Person, Student } = require('../src/bai3_1_prototypes');

describe('Bài 3.1: Prototypes', () => {
    describe('Person Constructor', () => {
        test('Tạo instance Person với properties đúng', () => {
            const person = new Person('Nguyễn Văn A', 30);
            expect(person.name).toBe('Nguyễn Văn A');
            expect(person.age).toBe(30);
        });

        test('Person có method introduce', () => {
            const person = new Person('Trần Thị B', 25);
            expect(typeof person.introduce).toBe('function');
        });

        test('Method introduce trả về chuỗi đúng', () => {
            const person = new Person('Phạm Văn C', 28);
            expect(person.introduce()).toBe('Xin chào, tôi là Phạm Văn C, 28 tuổi');
        });

        test('Method haveBirthday tăng tuổi lên 1', () => {
            const person = new Person('Lê Thị D', 20);
            expect(person.age).toBe(20);
            person.haveBirthday();
            expect(person.age).toBe(21);
        });

        test('haveBirthday có thể gọi nhiều lần', () => {
            const person = new Person('Hoàng Văn E', 25);
            person.haveBirthday();
            person.haveBirthday();
            person.haveBirthday();
            expect(person.age).toBe(28);
        });

        test('Methods được định nghĩa trên prototype', () => {
            const person = new Person('Dương Thị F', 22);
            expect(person.hasOwnProperty('introduce')).toBe(false);
            expect(Person.prototype.hasOwnProperty('introduce')).toBe(true);
        });

        test('Hai instances không chia sẻ instance properties', () => {
            const person1 = new Person('Người 1', 20);
            const person2 = new Person('Người 2', 25);
            person1.haveBirthday();
            expect(person1.age).toBe(21);
            expect(person2.age).toBe(25);
        });

        test('Hai instances chia sẻ methods từ prototype', () => {
            const person1 = new Person('Người 1', 20);
            const person2 = new Person('Người 2', 25);
            expect(person1.introduce === person2.introduce).toBe(true);
        });
    });

    describe('Student Constructor - Kế thừa từ Person', () => {
        test('Tạo instance Student với properties đúng', () => {
            const student = new Student('Ngô Văn G', 18, 'Đại học Bách Khoa');
            expect(student.name).toBe('Ngô Văn G');
            expect(student.age).toBe(18);
            expect(student.school).toBe('Đại học Bách Khoa');
        });

        test('Student kế thừa method introduce từ Person', () => {
            const student = new Student('Bùi Thị H', 19, 'Đại học Kinh tế');
            // Student override introduce nên sẽ khác
            expect(typeof student.introduce).toBe('function');
        });

        test('Student introduce trả về thông tin kế thừa và riêng', () => {
            const student = new Student('Trương Văn I', 17, 'Trường THPT Chuyên');
            expect(student.introduce()).toBe('Xin chào, tôi là Trương Văn I, 17 tuổi, học tại Trường THPT Chuyên');
        });

        test('Student có method study', () => {
            const student = new Student('Cao Thị K', 20, 'Đại học Ngoại thương');
            expect(typeof student.study).toBe('function');
        });

        test('Method study trả về chuỗi đúng', () => {
            const student = new Student('Đỗ Văn L', 18, 'Đại học Quốc gia');
            expect(student.study()).toBe('Đỗ Văn L đang học tại Đại học Quốc gia');
        });

        test('Student kế thừa method haveBirthday từ Person', () => {
            const student = new Student('Võ Thị M', 17, 'Trường cấp 3');
            expect(typeof student.haveBirthday).toBe('function');
            student.haveBirthday();
            expect(student.age).toBe(18);
        });

        test('Student instance là instance của cả Student và Person', () => {
            const student = new Student('Hà Văn N', 19, 'Đại học Sư phạm');
            expect(student instanceof Student).toBe(true);
            expect(student instanceof Person).toBe(true);
        });

        test('Prototype chain đúng cho Student', () => {
            const student = new Student('Tú Thị O', 16, 'Trường chuyên');
            expect(Object.getPrototypeOf(student) === Student.prototype).toBe(true);
            expect(Object.getPrototypeOf(Student.prototype) === Person.prototype).toBe(true);
        });

        test('Student.prototype.constructor trỏ đến Student', () => {
            expect(Student.prototype.constructor === Student).toBe(true);
        });

        test('Nhiều students không chia sẻ instance properties', () => {
            const student1 = new Student('Học sinh 1', 18, 'Trường A');
            const student2 = new Student('Học sinh 2', 19, 'Trường B');
            expect(student1.name).toBe('Học sinh 1');
            expect(student2.name).toBe('Học sinh 2');
            expect(student1.school).toBe('Trường A');
            expect(student2.school).toBe('Trường B');
        });
    });

    describe('Kế thừa từ Person - Edge Cases', () => {
        test('Person có thể tạo với tên rỗng', () => {
            const person = new Person('', 25);
            expect(person.name).toBe('');
            expect(person.age).toBe(25);
        });

        test('Person có thể tạo với tuổi 0', () => {
            const person = new Person('Bé', 0);
            expect(person.age).toBe(0);
            person.haveBirthday();
            expect(person.age).toBe(1);
        });

        test('Person có thể tạo với tuổi âm (không validate)', () => {
            const person = new Person('Người', -5);
            expect(person.age).toBe(-5);
        });

        test('Student có thể ghi đè properties của Person', () => {
            const student = new Student('Học sinh', 20, 'Trường');
            student.age = 21;
            student.school = 'Trường khác';
            expect(student.age).toBe(21);
            expect(student.school).toBe('Trường khác');
        });

        test('Student có thể thêm properties mới', () => {
            const student = new Student('Học sinh', 20, 'Trường');
            student.studentId = 'SV001';
            expect(student.studentId).toBe('SV001');
        });

        test('Person introduce với tên chứa ký tự đặc biệt', () => {
            const person = new Person("O'Brien", 30);
            expect(person.introduce()).toBe("Xin chào, tôi là O'Brien, 30 tuổi");
        });

        test('Student study với tên trường chứa ký tự đặc biệt', () => {
            const student = new Student('Học sinh', 20, "Đại học Bách Khoa TP.HCM");
            expect(student.study()).toBe("Học sinh đang học tại Đại học Bách Khoa TP.HCM");
        });
    });

    describe('Prototype Chain Verification', () => {
        test('Person.prototype.constructor === Person', () => {
            expect(Person.prototype.constructor === Person).toBe(true);
        });

        test('instanceof operator hoạt động đúng', () => {
            const person = new Person('Người', 30);
            const student = new Student('Học sinh', 20, 'Trường');
            
            expect(person instanceof Person).toBe(true);
            expect(person instanceof Student).toBe(false);
            expect(student instanceof Student).toBe(true);
            expect(student instanceof Person).toBe(true);
        });

        test('Object.getPrototypeOf trỏ đúng', () => {
            const student = new Student('Học sinh', 20, 'Trường');
            const studentProto = Object.getPrototypeOf(student);
            const studentProtoProto = Object.getPrototypeOf(studentProto);
            
            expect(studentProto === Student.prototype).toBe(true);
            expect(studentProtoProto === Person.prototype).toBe(true);
        });

        test('Methods không được sao chép vào instance', () => {
            const person = new Person('Người', 30);
            const ownProps = Object.getOwnPropertyNames(person);
            
            expect(ownProps).toContain('name');
            expect(ownProps).toContain('age');
            expect(ownProps).not.toContain('introduce');
            expect(ownProps).not.toContain('haveBirthday');
        });

        test('Student instance có tất cả properties riêng', () => {
            const student = new Student('Học sinh', 20, 'Trường');
            const ownProps = Object.getOwnPropertyNames(student);
            
            expect(ownProps).toContain('name');
            expect(ownProps).toContain('age');
            expect(ownProps).toContain('school');
        });
    });

    describe('Method Behavior với Inheritance', () => {
        test('Person.prototype.introduce có thể gọi cho Person instance', () => {
            const person = new Person('Người', 30);
            const result = Person.prototype.introduce.call(person);
            expect(result).toBe('Xin chào, tôi là Người, 30 tuổi');
        });

        test('Person.prototype.introduce có thể gọi cho Student instance', () => {
            const student = new Student('Học sinh', 20, 'Trường');
            const result = Person.prototype.introduce.call(student);
            expect(result).toBe('Xin chào, tôi là Học sinh, 20 tuổi');
        });

        test('Student.prototype.introduce ghi đè Person.prototype.introduce', () => {
            const student = new Student('Học sinh', 20, 'Trường');
            const personResult = Person.prototype.introduce.call(student);
            const studentResult = student.introduce();
            
            expect(personResult).not.toBe(studentResult);
            expect(studentResult).toContain('Trường');
        });
    });
});
