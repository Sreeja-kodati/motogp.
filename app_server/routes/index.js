const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.render('home', { title: 'MotoGP - Home' }));
router.get('/team', (req, res) => res.render('team', { title: 'MotoGP - Team' }));
router.get('/riders', (req, res) => res.render('riders', { title: 'MotoGP - Riders' }));
router.get('/sponsors', (req, res) => res.render('sponsors', { title: 'MotoGP - Sponsors' }));

module.exports = router;
