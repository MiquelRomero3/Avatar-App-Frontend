export class CreateUserDto {
  name!: string;
  email!: string;
  password!: string;
  height?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  sex?: string;
  profilePhotoUrl?: string;
  tryOnPhotoUrl?: string;
}
