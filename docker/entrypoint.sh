#!/bin/bash
set -euo pipefail
IFS=$'\n\t'

/opt/cfx-server/FXServer \
    +set citizen_dir /opt/cfx-server/citizen/ \
    +exec "$1" \
    +set sv_licenseKey "$CFX_LICENSE_KEY"
