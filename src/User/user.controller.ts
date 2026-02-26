import { Router } from 'express';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { authMiddleware } from '../auth/auth.middleware';

const router = Router();
const userService = new UserService();

router.post('/register', async (req, res) => {
  try {
    const dto: CreateUserDto = req.body;
    const user = await userService.register(dto);
    res.status(201).json(user);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await userService.login(email, password);
    res.json(result);
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }
});

router.get(
  '/me/profile-photo',
  authMiddleware,
  async (req, res) => {
    if (!req.user) {
      return res.status(401).json({ message: 'No auth' });
    }

    const photoUrl = await userService.getProfilePhoto(req.user.userId);

    res.json({ profilePhotoUrl: photoUrl || null });
  }
);

router.patch('/me/profile-photo', authMiddleware, async (req, res) => {
  const { profilePhotoUrl } = req.body; // camelCase del frontend

  if (!req.user) return res.status(401).json({ message: 'No auth' });

  try {
    const updatedUser = await userService.updateProfilePhoto(req.user.userId, profilePhotoUrl);
    res.json(updatedUser);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/logout', authMiddleware, async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(400).json({ message: 'Token missing' });

    await userService.logout(token);
    res.status(200).json({ message: 'Logout successful' });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: 'Logout failed' });
  }
});

router.patch('/me/username', authMiddleware, async (req, res) => {
  if (!req.user) return res.status(401).json({ message: 'No auth' });

  const { name } = req.body;

  try {
    const user = await userService.updateUsername(req.user.userId, name);
    res.json(user);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

router.patch('/me/measures', authMiddleware, async (req, res) => {
  if (!req.user) return res.status(401).json({ message: 'No auth' });

  try {
    const user = await userService.updateMeasures(req.user.userId, req.body);
    res.json(user);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});




export default router;
