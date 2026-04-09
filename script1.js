let produits = [];
let total = 0;

// Ajouter produit
function ajouterPanier(nom, prix) {
    produits.push({nom, prix});
    total += prix;

    alert(nom + " ajouté !");

    // Mettre à jour le panier si on est déjà dessus
    if (document.getElementById("panierSection").style.display === "block") {
        afficherSection("panierSection");
    }
}

// Afficher section
function afficherSection(section) {
    document.getElementById("accueil").style.display = "none";
    document.getElementById("produits").style.display = "none";
    document.getElementById("contact").style.display = "none";
    document.getElementById("panierSection").style.display = "none";

    document.getElementById(section).style.display = "block";

    // Afficher panier
    if (section === "panierSection") {
        let contenu = document.getElementById("contenuPanier");
        contenu.innerHTML = "";

        produits.forEach(function(p) {
            contenu.innerHTML += "<li>" + p.nom + " - " + p.prix + " FCFA</li>";
        });

        document.getElementById("total").innerText =
            "Total : " + total + " FCFA";
    }
}

// Afficher accueil au début
window.onload = function() {
    afficherSection('accueil');
}

// Formulaire contact
function envoyer(event) {
    event.preventDefault();
    alert("Message envoyé !");
}

// Vider panier
function viderPanier() {
    produits = [];
    total = 0;

    document.getElementById("contenuPanier").innerHTML = "";
    document.getElementById("total").innerText = "Total : 0 FCFA";
}

// Commander
function commander() {
    if (produits.length === 0) {
        alert("Votre panier est vide !");
        return;
    }
    alert("Merci pour votre commande ! Total à payer : " + total + " FCFA");
    viderPanier();
}