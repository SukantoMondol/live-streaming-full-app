import { Controller, Post, UseInterceptors, UploadedFile, Get, Param, Res, StreamableFile, Req } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';

@Controller('storage')
export class StorageController {

    @Post('upload')
    @UseInterceptors(FileInterceptor('file'))
    async uploadFile(@UploadedFile() file: any, @Req() req: any) {
        // Generate the URL for the uploaded file
        // Assuming server is running on localhost:3001 or whatever HOST/PORT is set
        const protocol = req.protocol;
        const host = req.get('host');
        const fileUrl = `${protocol}://${host}/uploads/${file.filename}`;

        return {
            message: 'File uploaded successfully',
            url: fileUrl,
            filename: file.filename,
        };
    }
}
