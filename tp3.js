

const produits = [
    { nom: "Clavier", prix: 250, stock: 10 },
    { nom: "Souris", prix: 120, stock: 0 },
    { nom: "Ecran", prix: 1800, stock: 5 },
    { nom: "Casque", prix: 350, stock: 8 },
    { nom: "Webcam", prix: 450, stock: 0 }
];




function afficherProduit(produit) {
    console.log(produit.nom, produit.prix, produit.stock);
}


function afficherSiDisponible(produit) {
    if (produit.stock > 0) {
        console.log(produit.nom);
    }
}


function afficherAvecReduction(produit, reduction) {
    let nouveauPrix = produit.prix - (produit.prix * reduction / 100);

    console.log(produit.nom, "Nouveau prix :", nouveauPrix);
}


function parcourirProduits(produits, callback) {
    for (let i = 0; i < produits.length; i++) {
        callback(produits[i]);
    }
}


console.log("AFFICHAGE DES PRODUITS");

parcourirProduits(produits, afficherProduit);

console.log("PRODUITS DISPONIBLES");

parcourirProduits(produits, afficherSiDisponible);

console.log("PRODUITS AVEC REDUCTION");

parcourirProduits(produits, function(produit) {
    afficherAvecReduction(produit, 20);
});



function filtrerProduits(produits, condition) {
    let resultat = [];

    for (let i = 0; i < produits.length; i++) {
        if (condition(produits[i])) {
            resultat.push(produits[i]);
        }
    }

    return resultat;
}


let disponibles = filtrerProduits(produits, function(produit) {
    return produit.stock > 0;
});

console.log("Produits disponibles :", disponibles);


let moins500 = filtrerProduits(produits, function(produit) {
    return produit.prix < 500;
});

console.log("Produits moins de 500 DH :", moins500);


let rupture = filtrerProduits(produits, function(produit) {
    return produit.stock === 0;
});

console.log("Produits en rupture :", rupture);




function transformerProduits(produits, callback) {
    let resultat = [];

    for (let i = 0; i < produits.length; i++) {
        resultat.push(callback(produits[i]));
    }

    return resultat;
}


let noms = transformerProduits(produits, function(produit) {
    return produit.nom;
});

console.log("Noms des produits :", noms);

// Prix apres reduction de 20%
let prixReduits = transformerProduits(produits, function(produit) {
    return produit.prix - (produit.prix * 20 / 100);
});

console.log("Prix apres reduction :", prixReduits);

// Valeur du stock (prix * stock)
let valeursStock = transformerProduits(produits, function(produit) {
    return produit.prix * produit.stock;
});

console.log("Valeurs des stocks :", valeursStock);




function conditionDisponible(produit) {
    return produit.stock > 0;
}

let resultat1 = filtrerProduits(produits, conditionDisponible);

console.log("Fonction declaree :", resultat1);



let resultat2 = filtrerProduits(produits, function(produit) {
    return produit.prix < 500;
});

console.log("Fonction anonyme :", resultat2);


let resultat3 = filtrerProduits(produits, produit => produit.stock === 0);

console.log("Fonction flechee :", resultat3);





produits.forEach(function(produit) {
    console.log("Produit :", produit.nom);
});


let produitsDisponibles = produits.filter(function(produit) {
    return produit.stock > 0;
});

console.log("Produits disponibles :", produitsDisponibles);

let nomsProduits = produits.map(function(produit) {
    return produit.nom;
});

console.log("Noms :", nomsProduits);


let nomsMoins500 = produits
    .filter(produit => produit.stock > 0 && produit.prix < 500)
    .map(produit => produit.nom);

console.log("Noms des produits disponibles a moins de 500 DH :", nomsMoins500);




function fraisCarte(montant) {
    return montant * 0.02;
}


function fraisWallet(montant) {
    return montant * 0.01;
}


function fraisLivraison(montant) {
    return 20;
}




function effectuerPaiement(montant, calculerFrais, confirmerPaiement) {

    if (montant <= 0) {
        console.log("Erreur : montant invalide");
        return;
    }

  
    let frais = calculerFrais(montant);

  
    let total = montant + frais;

    console.log("Montant initial :", montant, "DH");
    console.log("Frais :", frais, "DH");
    console.log("Total :", total, "DH");

  
    if (confirmerPaiement) {
        confirmerPaiement(total);
    }

    return total;
}




console.log("PAIEMENT PAR CARTE");

effectuerPaiement(1000, fraisCarte);

console.log("PAIEMENT PAR WALLET");

effectuerPaiement(1000, fraisWallet);

console.log("PAIEMENT AVEC LIVRAISON");

effectuerPaiement(1000, fraisLivraison);





function fraisVirement(montant) {
    return 0;
}

console.log("PAIEMENT PAR VIREMENT");

effectuerPaiement(1000, fraisVirement);




function confirmerEmail(total) {
    console.log("Confirmation envoyee par Email");
    console.log("Montant confirme :", total, "DH");
}


function confirmerSMS(total) {
    console.log("Confirmation envoyee par SMS");
    console.log("Montant confirme :", total, "DH");
}

console.log("PAIEMENT AVEC EMAIL");

effectuerPaiement(1000, fraisCarte, confirmerEmail);

console.log("PAIEMENT AVEC SMS");

effectuerPaiement(500, fraisWallet, confirmerSMS);




effectuerPaiement(
    1000,

    function(montant) {
        return montant * 0.03;
    },

    total => {
        console.log("Paiement confirme par fonction flechee :", total, "DH");
    }
);
