FROM node:22
USER node
WORKDIR /home/node/app
COPY --chown=node:node package*.json ./
RUN npm install && chmod -R u+w node_modules
COPY --chown=node:node . .
CMD ["npm", "run", "dev"]