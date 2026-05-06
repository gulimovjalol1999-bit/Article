import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { DoneCallback } from "passport";
import { Strategy } from "passport-google-oauth20";

export class GoogleStrategy extends PassportStrategy(Strategy, "google") {
  constructor(configService: ConfigService) {
    super({
      clientID: configService.getOrThrow<string>("GOOGLE_CLIENT_ID"),
      clientSecret: configService.getOrThrow<string>("GOOGLE_CLIENT_SECRET"),
      callbackURL: "http://localhost:4001/auth/google/callback",
      scope: ["email", "profile"] 
    })
  }

  async validate(accessToken: string, refreshToken: string, profile: any, done: DoneCallback) {
    const { displayName, name, emails, photos } = profile

    const user = {
      username: displayName,
      email: emails[0].value,
      firstName: name.givenName,
      lastName: name.familyName,
      profilePicture: photos[0].value,
      accessToken
    }
    
    done(null, user)
  }
}

// configService.get<string>("GOOGLE_CLIENT_ID")!
// configService.get<string>("GOOGLE_CLIENT_SECRET")!