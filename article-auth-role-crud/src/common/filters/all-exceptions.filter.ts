import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse = exception instanceof HttpException ? exception.getResponse() : null;

    let code = status === HttpStatus.BAD_REQUEST ? 'BAD_REQUEST' : 'INTERNAL_ERROR';
    let message: any = 'Internal server error';

    if (exceptionResponse && typeof exceptionResponse === 'object') {
        code = (exceptionResponse as any).code || code;
        message = (exceptionResponse as any).message || exceptionResponse;
    } else if (exception instanceof HttpException) {
        message = exception.message;
    }

    response.status(status).json({
      statusCode: status,
      code,
      message,
      timestamp: new Date().toISOString(),
    });
  }
}
