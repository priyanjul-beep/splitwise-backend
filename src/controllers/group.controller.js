const groupService = require("../services/group.service");

exports.createGroup = async (req, res) => {
  const group = await groupService.createGroup(req.body.name);
  res.status(201).json(group);
};

exports.addUserToGroup = async (req, res) => {
  const { groupId } = req.params;
  const { userId } = req.body;
  await groupService.addUserToGroup(groupId, userId);
  res.json({ message: "User added to group" });
};
