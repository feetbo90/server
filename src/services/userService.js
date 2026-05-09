const { User, Task } = require('../../models');

exports.create = async ({ name, email, passwordHash }) => {
  return User.create({ name, email, passwordHash });
};

exports.list = async () => {
  return User.findAll({ attributes: ['id', 'name', 'email', 'createdAt'] });
};

exports.findById = async (id) => {
  return User.findByPk(id, { attributes: ['id', 'name', 'email', 'createdAt'] });
};

exports.tasksByUser = async (id) => {
  return Task.findAll({ where: { userId: id }, order: [['createdAt', 'DESC']] });
};
