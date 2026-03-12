// Module de gestion de bibliothèque
  // Retourne une copie triée par titre (ordre alphabétique)
   function lister(livres) {
    return [...livres].sort((a, b) => a.titre.localeCompare(b.titre));
  }
  // Génère un nouvel ID basé sur le max existant
   function genererId(livres) {
    return livres.length ? Math.max(...livres.map(l => l.id)) + 1 : 1;
  }
  // Ajoute un livre (génère un id si absent)
  function ajouter(livres, livre) {
    const id = livre.id ?? genererId(livres);
    return [...livres, { ...livre, id }];
  }
  // Met à jour un livre existant
  function maj(livres, id, patch) {
    return livres.map(l => l.id === id ? { ...l, ...patch } : l);
  }
  // Supprime un livre par son id
  function supprimer(livres, id) {
    return livres.filter(l => l.id !== id);
  }
  // Recherche par titre ou auteur (insensible à la casse)
  function rechercher(livres, q) {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    return livres.filter(l => 
      l.titre.toLowerCase().includes(query) || 
      l.auteur.toLowerCase().includes(query)
    );
  }
// Données initiales
const livresInit = [
  { id: 1, titre: "Clean Code", auteur: "Robert Martin", annee: 2008, stock: 5, prix: 35 },
  { id: 2, titre: "The Pragmatic Programmer", auteur: "David Thomas", annee: 1999, stock: 3, prix: 45 },
  { id: 3, titre: "Design Patterns", auteur: "Erich Gamma", annee: 1994, stock: 2, prix: 50 },
  { id: 4, titre: "JavaScript: The Good Parts", auteur: "Douglas Crockford", annee: 2008, stock: 4, prix: 30 }
];
// Démonstration
console.log("=== Gestion de bibliothèque ===");
let etat = [...livresInit];
// Ajout
etat = ajouter(etat, { titre: "Refactoring", auteur: "Martin Fowler", annee: 1999, stock: 4, prix: 40 });
console.log("Après ajout de 'Refactoring' :", etat.map(l => l.titre).join(', '));
// Mise à jour
etat = maj(etat, 2, { stock: 3 }); // id 2 est "The Pragmatic Programmer"
console.log("Après mise à jour du stock du livre id 2 :", etat.find(l => l.id === 2));
// Suppression
etat = supprimer(etat, 4);
console.log("Après suppression du livre id 4 :", etat.map(l => l.titre).join(', '));
// Lister trié
console.log("Liste triée par titre :");
lister(etat).forEach(l => console.log("- ${l.titre}"));
// Recherche
console.log("Recherche 'martin' :");
rechercher(etat, "martin").forEach(l => console.log("- ${l.titre} par ${l.auteur}"));
console.log("\nRecherche 'clean' :");
rechercher(etat, "clean").forEach(l => console.log("   - ${l.titre} par ${l.auteur}"));