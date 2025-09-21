// ประเภทข้อมูลสำหรับ Portfolio
export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
  school: string;
  gpa: number;
  specialSkills: string;
  applicationReason: string;
  major: string;
  university: string;
  profileImage?: string;
  activityImages?: string[];
  awardImages?: string[];
  workImages?: string[];
  createdAt: Date;
}

export interface FormData {
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
  school: string;
  gpa: number;
  specialSkills: string;
  applicationReason: string;
  major: string;
  university: string;
}