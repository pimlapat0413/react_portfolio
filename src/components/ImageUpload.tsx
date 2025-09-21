import React, { useState } from 'react';
import './ImageUpload.css';

interface ImageUploadProps {
  label: string;
  maxFiles?: number;
  onImagesChange: (images: string[]) => void;
  existingImages?: string[];
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  label,
  maxFiles = 5,
  onImagesChange,
  existingImages = []
}) => {
  const [images, setImages] = useState<string[]>(existingImages);
  const [dragActive, setDragActive] = useState(false);

  const handleFiles = (files: FileList) => {
    const newImages: string[] = [];
    const remainingSlots = maxFiles - images.length;
    const filesToProcess = Math.min(files.length, remainingSlots);

    for (let i = 0; i < filesToProcess; i++) {
      const file = files[i];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          newImages.push(result);
          
          if (newImages.length === filesToProcess) {
            const updatedImages = [...images, ...newImages];
            setImages(updatedImages);
            onImagesChange(updatedImages);
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const removeImage = (index: number) => {
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
    onImagesChange(updatedImages);
  };

  return (
    <div className="image-upload-container">
      <label className="image-upload-label">{label}</label>
      
      <div
        className={`upload-area ${dragActive ? 'drag-active' : ''} ${images.length >= maxFiles ? 'disabled' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleInputChange}
          className="file-input"
          disabled={images.length >= maxFiles}
        />
        
        <div className="upload-content">
          <div className="upload-icon">📷</div>
          <p className="upload-text">
            {images.length >= maxFiles 
              ? `ได้เพิ่มรูปครบ ${maxFiles} รูปแล้ว`
              : 'ลากและวางรูปภาพที่นี่ หรือคลิกเพื่อเลือกไฟล์'
            }
          </p>
          <p className="upload-subtext">
            สามารถเพิ่มได้สูงสุด {maxFiles} รูป (เหลือ {maxFiles - images.length} รูป)
          </p>
        </div>
      </div>

      {images.length > 0 && (
        <div className="image-preview-grid">
          {images.map((image, index) => (
            <div key={index} className="image-preview-item">
              <img src={image} alt={`ตัวอย่าง ${index + 1}`} />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="remove-image-btn"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};