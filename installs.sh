#!/bin/bash

# Dossier principal contenant les modules
addons_dir="/addons"

# Vérifier si le dossier addons existe
if [ ! -d "$addons_dir" ]; then
  echo "Erreur: Le dossier $addons_dir n'existe pas."
  exit 1
fi

# Parcourir chaque sous-dossier de /addons
for module_dir in "$addons_dir"/*; do
  # Vérifier si c'est un répertoire
  if [ -d "$module_dir" ]; then
    # Vérifier si le sous-dossier ui existe
    ui_dir="$module_dir/ui"
    if [ -d "$ui_dir" ]; then
      echo "Exécution de 'yarn install' dans $ui_dir"
      cd "$ui_dir" || exit
      # Exécuter la commande yarn install
      yarn install
      # Retourner au répertoire précédent
      cd - > /dev/null || exit
    else
      echo "Le dossier 'ui' n'existe pas dans $module_dir"
    fi
  fi
done

echo "Installation terminée dans tous les dossiers 'ui' trouvés."