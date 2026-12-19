export function verifierStock (stock, produitId, quantite) {
  if (!Number.isInteger(quantite) || quantite <= 0) {
    throw new Error('Quantité invalide')
  }
  if (!(produitId in stock)) {
    throw new Error('Produit inconnu')
  }
  return quantite <= stock[produitId]
}