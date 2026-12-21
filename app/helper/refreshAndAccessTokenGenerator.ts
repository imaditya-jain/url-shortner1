import "server-only";
import jwt, { SignOptions } from "jsonwebtoken";
import { User } from "@/app/types";

const refreshAndAccessTokenGenerator = (user: User): { accessToken: string; refreshToken: string } => {
  const {ACCESS_TOKEN_SECRET,ACCESS_TOKEN_EXPIRY,REFRESH_TOKEN_SECRET,REFRESH_TOKEN_EXPIRY,} = process.env;

  if ( !ACCESS_TOKEN_SECRET || !ACCESS_TOKEN_EXPIRY || !REFRESH_TOKEN_SECRET || !REFRESH_TOKEN_EXPIRY) throw new Error("Missing JWT environment variables")

  const accessToken = jwt.sign({id: user.id,name: user.name,email: user.email,},ACCESS_TOKEN_SECRET,{expiresIn: ACCESS_TOKEN_EXPIRY as SignOptions["expiresIn"],});

  const refreshToken = jwt.sign({id: user.id,},REFRESH_TOKEN_SECRET,{expiresIn: REFRESH_TOKEN_EXPIRY as SignOptions["expiresIn"],});

  return { accessToken, refreshToken };
};

export default refreshAndAccessTokenGenerator;
