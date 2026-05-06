import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { DoneCallback } from "passport";
import { Strategy } from "passport-github2";

export class GithubStrategy extends PassportStrategy(Strategy, "github") {
  constructor(configService: ConfigService) {
    super({
    clientID: configService.getOrThrow<string>("GITHUB_CLIENT_ID"),
    clientSecret: configService.getOrThrow<string>("GITHUB_CLIENT_SECRET"),
    callbackURL: "http://localhost:4001/auth/github/callback",
    scope: ["user:email"],
})
  }

  validate(accessToken: string, refreshToken: string, profile: any, done: DoneCallback) {
    console.log(profile);

    const {username, emails, photos} = profile
    
    const user = {
      username: username,
      email: emails[0].value,
      lastName: username,
      firstName: username,
      profilePicture: photos[0].value,
    } 

    done(null, user)
  }
}