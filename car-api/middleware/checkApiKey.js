// middleware/checkApiKey.js

const API_KEY = 'ma-super-cle-api-2024'; // <- tu peux garder ce nom comme dans l'énoncé

module.exports = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey) {
    return res.status(401).json({
      success: false,
      error: 'Non autorisé',
      message: 'Clé API manquante. Ajoutez le header x-api-key à votre requête'
    });
  }

  if (apiKey !== API_KEY) {
    return res.status(403).json({
      success: false,
      error: 'Accès refusé',
      message: 'Clé API invalide'
    });
  }

  console.log('✅ Clé API valide');
  next();
};
