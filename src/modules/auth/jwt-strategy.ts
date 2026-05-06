import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: "dhfsdifeuifdsiubiuiafa"
    })
  }

  async validate(payload: any) {
    return { userId: payload.sub, username: payload.username }
  }
}

// configService.get<string>("SECRET_KEY")!