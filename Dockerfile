# Imagem base oficial do Node.js
FROM node:18

# Define o diretório de trabalho dentro do container
WORKDIR /app

# Copia apenas os arquivos de dependências primeiro
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia o restante do projeto
COPY . .

# Gera o Prisma Client
RUN npx prisma generate

# Expõe a porta que a API vai rodar
EXPOSE 3333

# Comando padrão para iniciar a aplicação
CMD ["node", "src/index.js"]
