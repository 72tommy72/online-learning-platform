import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class JoiValidationPipe implements PipeTransform {
  constructor(private Schema: object) { }
    // value --> data from request [Body Param Query ]
    // metadata.type --> type of request [body param query]
  transform(value: any, metadata: ArgumentMetadata) {
    if (this.Schema[metadata.type]) {
      const { error } = this.Schema[metadata.type].validate(value, { abortEarly: false });
      if (error) { throw new BadRequestException(error.details) }
    }
    return value;
  }
}
