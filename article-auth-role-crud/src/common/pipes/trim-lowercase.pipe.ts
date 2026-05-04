import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class TrimAndLowercasePipe implements PipeTransform<string, string> {
  transform(value: string): string {
    if (value == null) {
      return value;
    }
    const v = String(value).trim().toLowerCase();
    console.log(`[PIPE] tag=${v}`);
    if (v.length === 0) {
      throw new BadRequestException({ code: 'EMPTY_TAG', message: 'tag must not be empty after trim' });
    }
    return v;
  }
}
