/**
 * Bài 3.1: Prototypes
 * Sử dụng prototype pattern để tạo constructor functions và kế thừa
 */

/**
 * Constructor function Person
 * @param {string} name - Tên của người
 * @param {number} age - Tuổi của người
 */
function Person(name, age) {
    this.name = name;
    this.age = age;
}

/**
 * Giới thiệu thông tin cá nhân
 * @returns {string} - Lời giới thiệu
 */
Person.prototype.introduce = function() {
    return `Xin chào, tôi là ${this.name}, ${this.age} tuổi`;
};

/**
 * Tăng tuổi thêm 1
 */
Person.prototype.haveBirthday = function() {
    this.age++;
};

/**
 * Constructor function Student - kế thừa từ Person
 * @param {string} name - Tên của học sinh
 * @param {number} age - Tuổi của học sinh
 * @param {string} school - Trường học
 */
function Student(name, age, school) {
    // Gọi constructor của Person
    Person.call(this, name, age);
    this.school = school;
}

/**
 * Thiết lập kế thừa - Student kế thừa từ Person
 */
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

/**
 * Method riêng cho Student - học tập
 * @returns {string} - Thông tin học sinh đang học
 */
Student.prototype.study = function() {
    return `${this.name} đang học tại ${this.school}`;
};

/**
 * Override method introduce cho Student
 * @returns {string} - Lời giới thiệu của học sinh
 */
Student.prototype.introduce = function() {
    return `${Person.prototype.introduce.call(this)}, học tại ${this.school}`;
};

module.exports = {
    Person,
    Student
};
