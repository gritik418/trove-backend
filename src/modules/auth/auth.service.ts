import { BadRequestException, Injectable } from '@nestjs/common';
import RegisterInputDto from './dto/register.dto';
import { PrismaService } from 'src/database/prisma/prisma.service';
import { HashingService } from 'src/common/hashing/hashing.service';
import { generateVerificationToken } from 'src/common/utils/verification-token';

@Injectable()
export class AuthService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly hashingService: HashingService,
  ) {}

  async register(data: RegisterInputDto) {
    const { firstName, lastName, email, password } = data;

    const existingUser = await this.prismaService.user.findUnique({
      where: { email },
      select: {
        id: true,
        isEmailVerified: true,
        emailVerificationTokenExpiry: true,
      },
    });

    const now = Date.now();

    if (existingUser) {
      if (existingUser.isEmailVerified === true) {
        throw new BadRequestException('Email is already registered.');
      }

      if (
        existingUser.emailVerificationTokenExpiry &&
        new Date(existingUser.emailVerificationTokenExpiry).getTime() > now
      ) {
        throw new BadRequestException(
          'Verification email already sent. Please check your inbox.',
        );
      } else {
        await this.prismaService.user.delete({
          where: { id: existingUser.id },
        });
      }
    }

    const hashedPassword: string =
      await this.hashingService.hashValue(password);

    const verificationToken: string = generateVerificationToken();

    const hashedVerificationToken: string = await this.hashingService.hashValue(
      verificationToken,
      8,
    );

    await this.prismaService.user.create({
      data: {
        firstName,
        lastName,
        email,
        password: hashedPassword,
        emailVerificationToken: hashedVerificationToken,
        emailVerificationTokenExpiry: new Date(now + 10 * 60 * 1000),
      },
    });

    return {
      success: true,
      message: 'User registered successfully.',
    };
  }
}
