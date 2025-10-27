import express from 'express';
import { AdminUser } from '../models';
import { authenticateToken, requireRole, AuthenticatedRequest } from '../middleware/auth';

const router = express.Router();

// Protect all admin routes
router.use(authenticateToken);

// Get all admin users (admin only)
router.get('/', requireRole(['admin']), async (req, res) => {
  try {
    const users = await AdminUser.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    console.error('Get admin users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new admin user (admin only)
router.post('/', requireRole(['admin']), async (req, res) => {
  try {
    const { email, password, fullName, role = 'staff', avatarUrl } = req.body;

    if (!email || !password || !fullName) {
      return res.status(400).json({ 
        error: 'Email, password, and full name are required' 
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ 
        error: 'Password must be at least 6 characters long' 
      });
    }

    // Check if user already exists
    const existingUser = await AdminUser.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const newUser = new AdminUser({
      email: email.toLowerCase(),
      password,
      fullName,
      role,
      avatarUrl,
    });

    await newUser.save();

    // Return user without password
    const userData = {
      id: newUser._id,
      email: newUser.email,
      fullName: newUser.fullName,
      role: newUser.role,
      avatarUrl: newUser.avatarUrl,
      createdAt: newUser.createdAt,
    };

    res.status(201).json({
      message: 'Admin user created successfully',
      user: userData,
    });
  } catch (error) {
    console.error('Create admin user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update admin user (admin only)
router.put('/:id', requireRole(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const { email, fullName, role, avatarUrl } = req.body;

    const user = await AdminUser.findById(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (email && email !== user.email) {
      const existingUser = await AdminUser.findOne({ email: email.toLowerCase() });
      if (existingUser && existingUser._id.toString() !== id) {
        return res.status(400).json({ error: 'Email already in use' });
      }
      user.email = email.toLowerCase();
    }

    if (fullName) user.fullName = fullName;
    if (role) user.role = role;
    if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;

    await user.save();

    res.json({
      message: 'Admin user updated successfully',
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        avatarUrl: user.avatarUrl,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    console.error('Update admin user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete admin user (admin only)
router.delete('/:id', requireRole(['admin']), async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;

    // Prevent self-deletion
    if (id === req.user!.id) {
      return res.status(400).json({ error: 'Cannot delete your own account' });
    }

    const user = await AdminUser.findById(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    await AdminUser.findByIdAndDelete(id);

    res.json({ message: 'Admin user deleted successfully' });
  } catch (error) {
    console.error('Delete admin user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;