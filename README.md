# ALU CUT PRO

Application web mobile de calcul et de devis pour les professionnels de la menuiserie aluminium et du vitrage.

## Démarrage
Cette première version est une application web statique. Le fichier principal est `index.html`.

## Publication
Le projet est prévu pour être hébergé sur Vercel depuis la branche `main`. Aucun framework ni commande de build n'est nécessaire pour cette version HTML autonome.

## Points à vérifier avant la mise en production
- Tester les calculs de profils et les dimensions sur plusieurs cas réels.
- Tester la génération et l'impression des devis PDF sur Android et ordinateur.
- Vérifier le service de paiement configuré dans l'application et ses endpoints.
- Vérifier les sauvegardes locales et les limites de stockage du navigateur.

## Dépendances externes
La page utilise Google Fonts, html2canvas et jsPDF via CDN. Une connexion Internet est donc nécessaire pour charger ces ressources.
