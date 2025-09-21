import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { usePortfolioStore } from '../store/portfolioStore';
import { ImageUpload } from './ImageUpload';
import type { FormData } from '../types';
import './PortfolioForm.css';

export const PortfolioForm: React.FC = () => {
  const { addStudent } = usePortfolioStore();
  
  // States for images
  const [profileImage, setProfileImage] = useState<string>('');
  const [activityImages, setActivityImages] = useState<string[]>([]);
  const [awardImages, setAwardImages] = useState<string[]>([]);
  const [workImages, setWorkImages] = useState<string[]>([]);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    addStudent({
      ...data,
      profileImage: profileImage,
      activityImages: activityImages,
      awardImages: awardImages,
      workImages: workImages
    });
    alert('เพิ่มข้อมูล Portfolio สำเร็จ!');
    reset();
    // Reset image states
    setProfileImage('');
    setActivityImages([]);
    setAwardImages([]);
    setWorkImages([]);
  };

  return (
    <div className="portfolio-form-container">
      <h2>แบบฟอร์ม Portfolio สำหรับสมัคร TCAS69</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="portfolio-form">
        <div className="form-group">
          <label htmlFor="firstName">ชื่อ *</label>
          <input
            type="text"
            id="firstName"
            {...register('firstName', { 
              required: 'กรุณากรอกชื่อ',
              minLength: { value: 2, message: 'ชื่อต้องมีอย่างน้อย 2 ตัวอักษร' }
            })}
          />
          {errors.firstName && <span className="error">{errors.firstName.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="lastName">นามสกุล *</label>
          <input
            type="text"
            id="lastName"
            {...register('lastName', { 
              required: 'กรุณากรอกนามสกุล',
              minLength: { value: 2, message: 'นามสกุลต้องมีอย่างน้อย 2 ตัวอักษร' }
            })}
          />
          {errors.lastName && <span className="error">{errors.lastName.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="address">ที่อยู่ *</label>
          <textarea
            id="address"
            rows={3}
            {...register('address', { 
              required: 'กรุณากรอกที่อยู่',
              minLength: { value: 10, message: 'ที่อยู่ต้องมีอย่างน้อย 10 ตัวอักษร' }
            })}
          />
          {errors.address && <span className="error">{errors.address.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phoneNumber">หมายเลขโทรศัพท์ *</label>
          <input
            type="tel"
            id="phoneNumber"
            {...register('phoneNumber', { 
              required: 'กรุณากรอกหมายเลขโทรศัพท์',
              pattern: {
                value: /^[0-9]{10}$/,
                message: 'หมายเลขโทรศัพท์ต้องเป็นตัวเลข 10 หลัก'
              }
            })}
          />
          {errors.phoneNumber && <span className="error">{errors.phoneNumber.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="school">โรงเรียน *</label>
          <input
            type="text"
            id="school"
            {...register('school', { 
              required: 'กรุณากรอกชื่อโรงเรียน'
            })}
          />
          {errors.school && <span className="error">{errors.school.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="gpa">GPA *</label>
          <input
            type="number"
            id="gpa"
            step="0.01"
            min="0"
            max="4"
            {...register('gpa', { 
              required: 'กรุณากรอก GPA',
              min: { value: 0, message: 'GPA ต้องมากกว่าหรือเท่ากับ 0' },
              max: { value: 4, message: 'GPA ต้องน้อยกว่าหรือเท่ากับ 4' },
              valueAsNumber: true
            })}
          />
          {errors.gpa && <span className="error">{errors.gpa.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="specialSkills">ความสามารถพิเศษ *</label>
          <textarea
            id="specialSkills"
            rows={4}
            {...register('specialSkills', { 
              required: 'กรุณากรอกความสามารถพิเศษ',
              minLength: { value: 10, message: 'ความสามารถพิเศษต้องมีอย่างน้อย 10 ตัวอักษร' }
            })}
          />
          {errors.specialSkills && <span className="error">{errors.specialSkills.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="applicationReason">เหตุผลในการสมัครเข้าเรียน *</label>
          <textarea
            id="applicationReason"
            rows={4}
            {...register('applicationReason', { 
              required: 'กรุณากรอกเหตุผลในการสมัครเข้าเรียน',
              minLength: { value: 20, message: 'เหตุผลต้องมีอย่างน้อย 20 ตัวอักษร' }
            })}
          />
          {errors.applicationReason && <span className="error">{errors.applicationReason.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="major">สาขาที่เลือก *</label>
          <select
            id="major"
            {...register('major', { required: 'กรุณาเลือกสาขา' })}
          >
            <option value="">-- เลือกสาขา --</option>
            <option value="วิศวกรรมคอมพิวเตอร์">วิศวกรรมคอมพิวเตอร์</option>
            <option value="วิทยาการคอมพิวเตอร์">วิทยาการคอมพิวเตอร์</option>
            <option value="เทคโนโลยีสารสนเทศ">เทคโนโลยีสารสนเทศ</option>
            <option value="วิศวกรรมซอฟต์แวร์">วิศวกรรมซอฟต์แวร์</option>
            <option value="นิติศาสตร์">นิติศาสตร์</option>
            <option value="แพทยศาสตร์">แพทยศาสตร์</option>
            <option value="บริหารธุรกิจ">บริหารธุรกิจ</option>
            <option value="อื่นๆ">อื่นๆ</option>
          </select>
          {errors.major && <span className="error">{errors.major.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="university">มหาวิทยาลัย *</label>
          <select
            id="university"
            {...register('university', { required: 'กรุณาเลือกมหาวิทยาลัย' })}
          >
            <option value="">-- เลือกมหาวิทยาลัย --</option>
            <option value="มหาวิทยาลัยแม่โจ้">มหาวิทยาลัยแม่โจ้</option>
            <option value="จุฬาลงกรณ์มหาวิทยาลัย">จุฬาลงกรณ์มหาวิทยาลัย</option>
            <option value="มหาวิทยาลัยธรรมศาสตร์">มหาวิทยาลัยธรรมศาสตร์</option>
            <option value="มหาวิทยาลัยมหิดล">มหาวิทยาลัยมหิดล</option>
            <option value="มหาวิทยาลัยเกษตรศาสตร์">มหาวิทยาลัยเกษตรศาสตร์</option>
            <option value="มหาวิทยาลัยศิลปกรรมศาสตร์">มหาวิทยาลัยศิลปกรรมศาสตร์</option>
            <option value="มหาวิทยาลัยรามคำแหง">มหาวิทยาลัยรามคำแหง</option>
            <option value="มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี">มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี</option>
            <option value="อื่นๆ">อื่นๆ</option>
          </select>
          {errors.university && <span className="error">{errors.university.message}</span>}
        </div>

        {/* Image Upload Sections */}
        <div className="image-upload-section">
          <h3>อัปโหลดรูปภาพ (ไม่บังคับ)</h3>
          
          <ImageUpload
            label="รูปประจำตัว"
            maxFiles={1}
            onImagesChange={(images) => setProfileImage(images[0] || '')}
            existingImages={profileImage ? [profileImage] : []}
          />

          <ImageUpload
            label="รูปกิจกรรม"
            maxFiles={5}
            onImagesChange={setActivityImages}
            existingImages={activityImages}
          />

          <ImageUpload
            label="รูปรางวัลที่ได้รับ"
            maxFiles={5}
            onImagesChange={setAwardImages}
            existingImages={awardImages}
          />

          <ImageUpload
            label="รูปผลงาน"
            maxFiles={5}
            onImagesChange={setWorkImages}
            existingImages={workImages}
          />
        </div>

        <button type="submit" className="submit-btn">
          ส่งข้อมูล Portfolio
        </button>
      </form>
    </div>
  );
};