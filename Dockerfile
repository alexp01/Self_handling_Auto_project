FROM node:22-bookworm-slim
WORKDIR /app

# Optional company certificate (e.g. Zscaler), passed with: --secret id=ca,src=<file>
ENV NODE_EXTRA_CA_CERTS=/usr/local/share/company-ca.pem
RUN --mount=type=secret,id=ca if [ -f /run/secrets/ca ]; then cp /run/secrets/ca $NODE_EXTRA_CA_CERTS; else touch $NODE_EXTRA_CA_CERTS; fi

# Playwright, Allure and Chromium
COPY package.json package-lock.json ./
RUN npm ci
RUN npx playwright install --with-deps --only-shell chromium

# Make Chromium trust the company certificate
RUN if [ -s $NODE_EXTRA_CA_CERTS ]; then \
      apt-get update && apt-get install -y --no-install-recommends libnss3-tools && \
      mkdir -p $HOME/.pki/nssdb && certutil -d sql:$HOME/.pki/nssdb -N --empty-password && \
      certutil -d sql:$HOME/.pki/nssdb -A -t "C,," -n company-ca -i $NODE_EXTRA_CA_CERTS; \
    fi

# Tests
COPY playwright.config.ts allurerc.mjs ./
COPY tests ./tests

ENTRYPOINT ["npm", "test", "--"]
