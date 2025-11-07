// ... (después de tu ruta POST /api/auth/login)

// ---
// @ruta    POST /api/auth/register-jefe
// @desc    Ruta temporal para crear el primer usuario Jefe
// @acceso  Público (¡BORRAR DESPUÉS!)
// ---
router.post('/register-jefe', async (req, res) => {
  const { nombre, email, password } = req.body;

  try {
    // Validar que no exista
    let usuario = await Usuario.findOne({ where: { email } });
    if (usuario) {
      return res.status(400).json({ msg: 'El email ya existe.' });
    }

    // Crear nuevo usuario Jefe (¡el modelo se encarga de encriptar!)
    usuario = await Usuario.create({
      nombre,
      email,
      password,
      rol: 'Jefe', // ¡La parte importante!
    });

    res.status(201).json({ msg: 'Usuario Jefe creado. Ahora borra esta ruta.' });

  } catch (error) {
    console.error(error.message);
    res.status(500).send('Error del Servidor');
  }
});

module.exports = router;