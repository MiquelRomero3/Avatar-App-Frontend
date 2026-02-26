// src/User/user.service.ts
import { UserRepository } from './user.repository';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { TokenRepository } from '../auth/token.repository';

export class UserService {
  private repository = UserRepository;

  async register(dto: CreateUserDto): Promise<User> {
    const existing = await this.repository.findByEmail(dto.email);
    if (existing) throw new Error('Usuari ja existeix');

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.repository.create({
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
      height: dto.height,
      chest: dto.chest,
      waist: dto.waist,
      hips: dto.hips,
      sex: dto.sex,
      profilePhotoUrl: dto.profilePhotoUrl,
      tryOnPhotoUrl: dto.tryOnPhotoUrl,
    });

    user.password = undefined;
    return user;
  }

  async login(email: string, password: string) {
    const user = await this.repository.findByEmail(email);
    if (!user || !user.password) throw new Error('Credencials incorrectes');

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new Error('Credencials incorrectes');

    const token = jwt.sign(
  { userId: user.id, email: user.email, isAdmin: user.isAdmin }, // <-- important
  process.env.JWT_SECRET as string,
  { expiresIn: '1d' }
);

    user.password = undefined;
    return { token, user };
  }

  async getProfilePhoto(userId: number): Promise<string | null> {
    return this.repository.findProfilePhotoByUserId(userId);
  }

  async updateProfilePhoto(userId: number, url: string) {
    return this.repository.update(userId, { profilePhotoUrl: url });
  }

  async updateUsername(userId: number, name: string): Promise<User> {
    if (!name || name.trim().length < 2) throw new Error('Nom invàlid');
    const user = await this.repository.update(userId, { name });
    user.password = undefined;
    return user;
  }

  async updateMeasures(
    userId: number,
    data: Pick<User, 'height' | 'chest' | 'waist' | 'hips'>
  ): Promise<User> {
    const allowedFields = ['height', 'chest', 'waist', 'hips'] as const;
    const filteredData: Partial<User> = {};

    for (const key of allowedFields) {
      if (data[key] !== undefined) filteredData[key] = data[key];
    }

    if (Object.keys(filteredData).length === 0) throw new Error('No hi ha dades per actualitzar');

    const user = await this.repository.update(userId, filteredData);
    user.password = undefined;
    return user;
  }

  async logout(token: string) {
    const decoded: any = jwt.decode(token);
    const now = Math.floor(Date.now() / 1000);
    const expiresIn = decoded?.exp ? decoded.exp - now : 3600; // default 1h
    await TokenRepository.add(token, expiresIn);
  }
}
