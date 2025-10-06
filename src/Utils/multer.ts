// import { BadRequestException } from '@nestjs/common';
// import { diskStorage } from 'multer';
// import { extname } from 'path';

// export const imageFileFilter = (_: any, file: Express.Multer.File, callback: Function) => {
//     if (!file.mimetype.match(/\/(jpg|jpeg|png|webp|pdf)$/)) {
//         return callback(
//             new BadRequestException('Only image files (jpg, jpeg, png, webp, pdf) are allowed!'),
//             false,
//         );
//     }
//     callback(null, true);
// };

// export const editFileName = (_: any, file: Express.Multer.File, callback: Function) => {
//     const name = file.originalname.split('.')[0].replace(/\s+/g, '-');
//     const fileExtName = extname(file.originalname);
//     const randomName = Array(4)
//         .fill(null)
//         .map(() => Math.round(Math.random() * 16).toString(16))
//         .join('');
//     callback(null, `${name}-${randomName}${fileExtName}`);
// };

// export const multerOptions = {
//     storage: diskStorage({
//         destination: './uploads', // تأكد إن عندك فولدر باسم uploads
//         filename: editFileName,
//     }),
//     fileFilter: imageFileFilter,
//     limits: {
//         fileSize: 5 * 1024 * 1024, // 5MB max
//     },
// };
import { BadRequestException } from '@nestjs/common';
import { memoryStorage } from 'multer';

export const fileFilter = (_: any, file: Express.Multer.File, callback: Function) => {
    if (!file.mimetype.match(/\/(jpg|jpeg|png|webp|pdf)$/)) {
        return callback(
            new BadRequestException('Only image/pdf files are allowed!'),
            false,
        );
    }
    callback(null, true);
};

export const multerOptions = {
    storage: memoryStorage(), // <== no local storage
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
    },
};
