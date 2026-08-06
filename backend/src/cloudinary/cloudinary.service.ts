import {
  Inject,
  Injectable,
} from '@nestjs/common';

import { v2 as Cloudinary } from 'cloudinary';

@Injectable()
export class CloudinaryService {

  constructor(
    @Inject('CLOUDINARY')
    private readonly cloudinary: typeof Cloudinary,
  ) {}

  async uploadFile(
    file: Express.Multer.File,
    folder: string,
  ) {
    return new Promise<any>((resolve, reject) => {

      const stream =
        this.cloudinary.uploader.upload_stream(
          {
            folder,
            resource_type: 'auto',
          },
          (error, result) => {

            if (error) {
              return reject(error);
            }

            resolve(result);

          },
        );

      stream.end(file.buffer);

    });
  }

  async deleteFile(
    publicId: string,
    resourceType: 'image' | 'video' | 'raw' = 'image',
  ) {
    return this.cloudinary.uploader.destroy(
      publicId,
      {
        resource_type: resourceType,
      },
    );
  }

}