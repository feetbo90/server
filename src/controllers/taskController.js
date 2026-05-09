const taskService = require('../services/taskService');
const userService = require('../services/userService');
const { AppError } = require('../utils/AppError');

exports.create = async (req, res, next) => {
  try {
    const title = String(req.body.title || '').trim();
    const userId = String(req.body.userId || '').trim();

    if (!title) throw new AppError(400, 'title wajib diisi');
    if (title.length > 120) throw new AppError(400, 'title maksimal 120 karakter');
    if (!userId) throw new AppError(400, 'userId wajib diisi');

    const user = await userService.findById(userId);
    if (!user) throw new AppError(404, 'User tidak ditemukan');

    const task = await taskService.create({ title, userId });
    res.status(201).json({ message: 'Task dibuat', data: task });
  } catch (e) {
    next(e);
  }
};

exports.list = async (req, res, next) => {
  try {
    const userId = req.query.userId ? String(req.query.userId) : undefined;
    const tasks = await taskService.list({ userId });

    res.json({ message: 'OK', data: tasks });
  } catch (e) {
    next(e);
  }
};

exports.detail = async (req, res, next) => {
  try {
    const task = await taskService.findById(req.params.id);
    if (!task) throw new AppError(404, 'Task tidak ditemukan');

    res.json({ message: 'OK', data: task });
  } catch (e) {
    next(e);
  }
};

exports.update = async (req, res, next) => {
  try {
    const patch = {};

    if ('title' in req.body) {
      const title = String(req.body.title || '').trim();
      if (!title) throw new AppError(400, 'title tidak boleh kosong');
      if (title.length > 120) throw new AppError(400, 'title maksimal 120 karakter');
      patch.title = title;
    }

    if ('done' in req.body) {
      if (typeof req.body.done !== 'boolean') {
        throw new AppError(400, 'done harus boolean');
      }
      patch.done = req.body.done;
    }

    const updated = await taskService.update(req.params.id, patch);
    if (!updated) throw new AppError(404, 'Task tidak ditemukan');

    res.json({ message: 'Task diupdate', data: updated });
  } catch (e) {
    next(e);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const ok = await taskService.remove(req.params.id);
    if (!ok) throw new AppError(404, 'Task tidak ditemukan');

    res.status(204).send();
  } catch (e) {
    next(e);
  }
};
