import { IsIn, IsNotEmpty } from 'class-validator';

export class UploadFileDto {
    @IsIn(['video', 'image'])
    @IsNotEmpty()
    folder: 'video' | 'image'; // لتحديد نوع الملف المرفوع وتخزينه في فولدر معين
}
