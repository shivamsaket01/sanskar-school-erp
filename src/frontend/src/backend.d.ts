import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Class {
    id: ClassId;
    name: string;
    createdAt: Timestamp;
    description: string;
}
export interface StudentFilter {
    classId?: ClassId;
    isActive?: boolean;
    searchName?: string;
    searchRoll?: string;
    sectionId?: SectionId;
}
export interface RecordPaymentRequest {
    paymentMethod: PaymentMethod;
    studentId: StudentId;
    feeStructureId: FeeStructureId;
    amountPaid: number;
    notes: string;
}
export interface UpdateSectionRequest {
    name?: string;
    capacity?: bigint;
}
export interface CreateUserRequest {
    name: string;
    role: Role;
    email: string;
    principalId: UserId;
}
export interface AttendanceReport {
    studentId: StudentId;
    presentDays: bigint;
    totalDays: bigint;
    lateDays: bigint;
    absentDays: bigint;
    attendancePercentage: number;
}
export type AttendanceId = bigint;
export interface Teacher {
    id: TeacherId;
    subjects: Array<string>;
    userId: UserId;
    joiningDate: Timestamp;
    isActive: boolean;
    assignedClasses: Array<ClassId>;
    employeeId: string;
    phone: string;
    qualification: string;
}
export interface FeePayment {
    id: FeePaymentId;
    status: PaymentStatus;
    paymentMethod: PaymentMethod;
    studentId: StudentId;
    feeStructureId: FeeStructureId;
    recordedBy: UserId;
    amountPaid: number;
    notes: string;
    paymentDate: Timestamp;
}
export interface CreateStudentRequest {
    dateOfBirth: string;
    userId: UserId;
    classId: ClassId;
    sectionId: SectionId;
    rollNumber: string;
    address: string;
    phone: string;
}
export type ExamId = bigint;
export interface CreateSectionRequest {
    name: string;
    classId: ClassId;
    capacity: bigint;
}
export interface Exam {
    id: ExamId;
    totalMarks: bigint;
    subject: string;
    name: string;
    createdAt: Timestamp;
    createdBy: UserId;
    classId: ClassId;
    examDate: string;
}
export interface UpdateUserRequest {
    name?: string;
    role?: Role;
    isActive?: boolean;
    email?: string;
}
export type ClassId = bigint;
export interface UpdateNoticeRequest {
    title?: string;
    content?: string;
    isActive?: boolean;
    targetClassId?: ClassId;
    recipientType?: RecipientType;
    targetSectionId?: SectionId;
}
export interface Student {
    id: StudentId;
    dateOfBirth: string;
    userId: UserId;
    classId: ClassId;
    isActive: boolean;
    sectionId: SectionId;
    rollNumber: string;
    address: string;
    enrollmentDate: Timestamp;
    phone: string;
}
export type FeePaymentId = bigint;
export interface MonthlyFeeTrend {
    month: string;
    collected: number;
}
export type FeeStructureId = bigint;
export type StudentId = bigint;
export type TeacherId = bigint;
export type ExamResultId = bigint;
export interface DashboardStats {
    totalFeesCollected: number;
    totalStudents: bigint;
    attendanceByClass: Array<AttendanceByClass>;
    totalTeachers: bigint;
    attendancePercentage: number;
    monthlyFeeTrend: Array<MonthlyFeeTrend>;
}
export type UserId = Principal;
export interface FeeSummary {
    pendingCount: bigint;
    totalFeesDue: number;
    totalFeesCollected: number;
    totalPending: number;
    paidCount: bigint;
}
export interface UpdateStudentRequest {
    dateOfBirth?: string;
    classId?: ClassId;
    isActive?: boolean;
    sectionId?: SectionId;
    rollNumber?: string;
    address?: string;
    phone?: string;
}
export type SectionId = bigint;
export interface UpdateTeacherRequest {
    subjects?: Array<string>;
    isActive?: boolean;
    employeeId?: string;
    phone?: string;
    qualification?: string;
}
export interface UserProfile {
    name: string;
    role: Role;
    email: string;
}
export interface EnterMarksRequest {
    studentId: StudentId;
    marksObtained: number;
    examId: ExamId;
    remarks: string;
}
export type Timestamp = bigint;
export interface UpdateFeeStructureRequest {
    dueDate?: string;
    description?: string;
    amount?: number;
}
export interface CreateClassRequest {
    name: string;
    description: string;
}
export interface CreateTeacherRequest {
    subjects: Array<string>;
    userId: UserId;
    employeeId: string;
    phone: string;
    qualification: string;
}
export interface StudentFeeStatus {
    status: PaymentStatus;
    studentId: StudentId;
    balance: number;
    totalPaid: number;
    feeStructure: FeeStructure;
}
export interface CreateNoticeRequest {
    title: string;
    content: string;
    targetClassId?: ClassId;
    recipientType: RecipientType;
    targetSectionId?: SectionId;
}
export interface UserRecord {
    name: string;
    createdAt: Timestamp;
    role: Role;
    isActive: boolean;
    email: string;
    principalId: UserId;
}
export interface FeeStructure {
    id: FeeStructureId;
    dueDate: string;
    description: string;
    classId: ClassId;
    academicYear: string;
    amount: number;
}
export interface CreateExamRequest {
    totalMarks: bigint;
    subject: string;
    name: string;
    classId: ClassId;
    examDate: string;
}
export interface Notice {
    id: NoticeId;
    title: string;
    postedBy: UserId;
    content: string;
    publishDate: Timestamp;
    isActive: boolean;
    targetClassId?: ClassId;
    recipientType: RecipientType;
    targetSectionId?: SectionId;
}
export interface ExamResult {
    id: ExamResultId;
    studentId: StudentId;
    marksObtained: number;
    createdAt: Timestamp;
    grade: string;
    examId: ExamId;
    remarks: string;
    percentage: number;
    enteredBy: TeacherId;
}
export interface UpdateExamRequest {
    totalMarks?: bigint;
    subject?: string;
    name?: string;
    examDate?: string;
}
export type NoticeId = bigint;
export interface Attendance {
    id: AttendanceId;
    status: AttendanceStatus;
    studentId: StudentId;
    date: string;
    createdAt: Timestamp;
    classId: ClassId;
    sectionId: SectionId;
    markedBy: TeacherId;
}
export interface CreateFeeStructureRequest {
    dueDate: string;
    description: string;
    classId: ClassId;
    academicYear: string;
    amount: number;
}
export interface PaginationParams {
    page: bigint;
    pageSize: bigint;
}
export interface AttendanceByClass {
    classId: bigint;
    className: string;
    percentage: number;
}
export interface StudentListResponse {
    total: bigint;
    students: Array<Student>;
    page: bigint;
    pageSize: bigint;
}
export interface Section {
    id: SectionId;
    name: string;
    createdAt: Timestamp;
    classId: ClassId;
    capacity: bigint;
}
export interface UpdateClassRequest {
    name?: string;
    description?: string;
}
export interface MarkAttendanceRequest {
    status: AttendanceStatus;
    studentId: StudentId;
    date: string;
    classId: ClassId;
    sectionId: SectionId;
}
export enum AttendanceStatus {
    present = "present",
    late = "late",
    absent = "absent"
}
export enum PaymentMethod {
    cash = "cash",
    check = "check",
    online = "online"
}
export enum PaymentStatus {
    pending = "pending",
    paid = "paid",
    partial = "partial"
}
export enum RecipientType {
    all = "all",
    specificClass = "specificClass",
    specificSection = "specificSection",
    studentsOnly = "studentsOnly",
    teachersOnly = "teachersOnly"
}
export enum Role {
    admin = "admin",
    teacher = "teacher",
    student = "student"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignRole(principalId: UserId, role: Role): Promise<boolean>;
    assignTeacherToClass(teacherId: TeacherId, classId: ClassId): Promise<boolean>;
    assignTeacherToSubject(teacherId: TeacherId, subject: string): Promise<boolean>;
    createClass(req: CreateClassRequest): Promise<Class>;
    createExam(req: CreateExamRequest): Promise<Exam>;
    createFeeStructure(req: CreateFeeStructureRequest): Promise<FeeStructure>;
    createNotice(req: CreateNoticeRequest): Promise<Notice>;
    createSection(req: CreateSectionRequest): Promise<Section>;
    createStudent(req: CreateStudentRequest): Promise<Student>;
    createTeacher(req: CreateTeacherRequest): Promise<Teacher>;
    createUser(req: CreateUserRequest): Promise<UserRecord>;
    deleteClass(id: ClassId): Promise<boolean>;
    deleteExam(id: ExamId): Promise<boolean>;
    deleteFeeStructure(id: FeeStructureId): Promise<boolean>;
    deleteNotice(id: NoticeId): Promise<boolean>;
    deleteSection(id: SectionId): Promise<boolean>;
    deleteStudent(id: StudentId): Promise<boolean>;
    deleteTeacher(id: TeacherId): Promise<boolean>;
    deleteUser(principalId: UserId): Promise<boolean>;
    enterMarks(req: EnterMarksRequest): Promise<ExamResult>;
    getAttendanceByDate(classId: ClassId, sectionId: SectionId, date: string): Promise<Array<Attendance>>;
    getAttendanceReport(studentId: StudentId, month: string | null): Promise<AttendanceReport>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getClass(id: ClassId): Promise<Class | null>;
    getDashboardStats(): Promise<DashboardStats>;
    getFeeSummary(academicYear: string | null): Promise<FeeSummary>;
    getMyAttendance(fromDate: string | null, toDate: string | null): Promise<Array<Attendance>>;
    getMyFeeStatus(academicYear: string | null): Promise<Array<StudentFeeStatus>>;
    getMyProfile(): Promise<UserRecord | null>;
    getMyResults(examId: ExamId | null): Promise<Array<ExamResult>>;
    getMyStudentProfile(): Promise<Student | null>;
    getMyTeacherProfile(): Promise<Teacher | null>;
    getNoticesByRole(): Promise<Array<Notice>>;
    getStudent(id: StudentId): Promise<Student | null>;
    getStudentAttendance(studentId: StudentId, fromDate: string | null, toDate: string | null): Promise<Array<Attendance>>;
    getStudentFeeStatus(studentId: StudentId, academicYear: string | null): Promise<Array<StudentFeeStatus>>;
    getStudentResults(studentId: StudentId, examId: ExamId | null): Promise<Array<ExamResult>>;
    getTeacher(id: TeacherId): Promise<Teacher | null>;
    getUnreadCount(): Promise<bigint>;
    getUser(principalId: UserId): Promise<UserRecord | null>;
    getUserProfile(user: UserId): Promise<UserProfile | null>;
    getUserRole(): Promise<Role>;
    isCallerAdmin(): Promise<boolean>;
    listClasses(): Promise<Array<Class>>;
    listExamResults(examId: ExamId): Promise<Array<ExamResult>>;
    listExams(classId: ClassId | null): Promise<Array<Exam>>;
    listFeeStructures(classId: ClassId | null): Promise<Array<FeeStructure>>;
    listNotices(isActive: boolean | null): Promise<Array<Notice>>;
    listPayments(studentId: StudentId | null, feeStructureId: FeeStructureId | null): Promise<Array<FeePayment>>;
    listSections(classId: ClassId | null): Promise<Array<Section>>;
    listStudents(filter: StudentFilter, pagination: PaginationParams): Promise<StudentListResponse>;
    listTeachers(): Promise<Array<Teacher>>;
    listUsers(): Promise<Array<UserRecord>>;
    markAttendance(req: MarkAttendanceRequest): Promise<Attendance>;
    markNoticeRead(noticeId: NoticeId): Promise<void>;
    recordPayment(req: RecordPaymentRequest): Promise<FeePayment>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveMyProfile(name: string, email: string): Promise<UserRecord>;
    updateClass(id: ClassId, req: UpdateClassRequest): Promise<Class | null>;
    updateExam(id: ExamId, req: UpdateExamRequest): Promise<Exam | null>;
    updateFeeStructure(id: FeeStructureId, req: UpdateFeeStructureRequest): Promise<FeeStructure | null>;
    updateNotice(id: NoticeId, req: UpdateNoticeRequest): Promise<Notice | null>;
    updateSection(id: SectionId, req: UpdateSectionRequest): Promise<Section | null>;
    updateStudent(id: StudentId, req: UpdateStudentRequest): Promise<Student | null>;
    updateTeacher(id: TeacherId, req: UpdateTeacherRequest): Promise<Teacher | null>;
    updateUser(principalId: UserId, req: UpdateUserRequest): Promise<UserRecord | null>;
}
