const express = require('express');
const router = express.Router();
const { 
  getAllSkills, 
  getSkill, 
  createSkill, 
  updateSkill, 
  deleteSkill 
} = require('../controllers/skillController');

// GET /api/skills - Get all skills
router.get('/', getAllSkills);

// GET /api/skills/:id - Get a skill by ID
router.get('/:id', getSkill);

// POST /api/skills - Create a new skill
router.post('/', createSkill);

// PUT /api/skills/:id - Update a skill
router.put('/:id', updateSkill);

// DELETE /api/skills/:id - Delete a skill
router.delete('/:id', deleteSkill);

module.exports = router;
