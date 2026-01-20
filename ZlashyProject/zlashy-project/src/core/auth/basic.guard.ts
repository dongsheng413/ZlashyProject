import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class BasicAuthGuard implements CanActivate {
  public canActivate(context: ExecutionContext): boolean | Promise<boolean> {
    let isAuth = false;

    const { AUTH_USERNAME: username, AUTH_PASSWORD: password } = process.env;

    try {
      const request = context.switchToHttp().getRequest();

      const jwtToken = request.headers.authorization;

      if (!jwtToken || !jwtToken.startsWith('Basic ')) {
        throw new UnauthorizedException();
      }

      const base64Payload = jwtToken.slice(6);
      const decodedPayload = Buffer.from(base64Payload, 'base64').toString(
        'utf-8',
      );
      const [reqUsername, reqPassword] = decodedPayload.split(':');

      if (reqUsername === username && reqPassword === password) {
        isAuth = true;
      }
    } catch (err) {
      throw new UnauthorizedException();
    }

    return isAuth;
  }
}
