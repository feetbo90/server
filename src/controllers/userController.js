const userService = require('../services/userService');
const { AppError } = require('../utils/AppError');

exports.create = async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!name) throw new AppError(400, 'name wajib diisi');
    if (!email || !email.includes('@')) throw new AppError(400, 'email tidak valid');
    if (!password || password.length < 6) {
      throw new AppError(400, 'password minimal 6 karakter');
    }

    const passwordHash = password;
    const user = await userService.create({ name, email, passwordHash });

    res.status(201).json({
      message: 'User dibuat',
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (e) {
    next(e);
  }
};

exports.list = async (req, res, next) => {
  try {
    const users = await userService.list();
    res.json({ message: 'OK', data: users });
  } catch (e) {
    next(e);
  }
};

exports.detail = async (req, res, next) => {
  try {
    const user = await userService.findById(req.params.id);
    if (!user) throw new AppError(404, 'User tidak ditemukan');

    res.json({ message: 'OK', data: user });
  } catch (e) {
    next(e);
  }
};

exports.tasks = async (req, res, next) => {
  try {
    const user = await userService.findById(req.params.id);
    if (!user) throw new AppError(404, 'User tidak ditemukan');

    const tasks = await userService.tasksByUser(req.params.id);
    res.json({ message: 'OK', data: tasks });
  } catch (e) {
    next(e);
  }
};
