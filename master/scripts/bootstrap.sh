#!/bin/bash
pnpm install || npm install
./empire.sh heal
./empire.sh status
