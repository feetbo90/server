const { Task } = require('../../models');

exports.create = async ({ title, userId }) => {
  return Task.create({ title, userId });
};

exports.list = async ({ userId }) => {
  const where = {};
  if (userId) where.userId = userId;

  return Task.findAll({ where, order: [['createdAt', 'DESC']] });
};

exports.findById = async (id) => {
  return Task.findByPk(id);
};

exports.update = async (id, patch) => {
  const task = await Task.findByPk(id);
  if (!task) return null;

  return task.update(patch);
};

exports.remove = async (id) => {
  const task = await Task.findByPk(id);
  if (!task) return false;

  await task.destroy();
  return true;
};
