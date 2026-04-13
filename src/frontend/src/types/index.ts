export type {
  Class,
  Section,
  Student,
  Teacher,
  UserProfile,
  UserRecord,
  DashboardStats,
  Attendance,
  AttendanceReport,
  AttendanceByClass,
  MonthlyFeeTrend,
  Exam,
  ExamResult,
  FeeStructure,
  FeePayment,
  StudentFeeStatus,
  FeeSummary,
  Notice,
  StudentListResponse,
  StudentFilter,
  PaginationParams,
  CreateStudentRequest,
  UpdateStudentRequest,
  CreateTeacherRequest,
  UpdateTeacherRequest,
  CreateClassRequest,
  CreateSectionRequest,
  CreateExamRequest,
  UpdateExamRequest,
  EnterMarksRequest,
  CreateFeeStructureRequest,
  RecordPaymentRequest,
  CreateNoticeRequest,
  MarkAttendanceRequest,
  ClassId,
  SectionId,
  StudentId,
  TeacherId,
  ExamId,
  ExamResultId,
  FeeStructureId,
  FeePaymentId,
  NoticeId,
  UserId,
  Timestamp,
} from "../backend";

export {
  Role,
  AttendanceStatus,
  PaymentStatus,
  PaymentMethod,
  RecipientType,
} from "../backend";

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (value: unknown, row: T) => React.ReactNode;
  align?: "left" | "center" | "right";
}
