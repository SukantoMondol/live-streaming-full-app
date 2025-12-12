export declare class StorageController {
    uploadFile(file: any, req: any): Promise<{
        message: string;
        url: string;
        filename: any;
    }>;
}
