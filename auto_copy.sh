#!/bin/bash

SRC="$(dirname "$0")/js/"
SRC1="$(dirname "$0")/css/"

fswatch -o "$SRC" "$SRC1" | while read; do
  echo "Changes detected. Copying files...";
  cp -R -f ./js/ ../absol-form/node_modules/absol-acomp/js/ ;
  cp -R -f ./css/ ../absol-form/node_modules/absol-acomp/css/ ;

done
