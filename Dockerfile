FROM node:18

ENV NODE_ENV=production
ENV TZ=Asia/Manila

COPY app/ /home/node/app
RUN chmod 777 /home/node/app/*

WORKDIR /home/node/app

RUN apt-get update && apt-get install -y 
RUN apt-get install -y ca-certificates fonts-liberation libappindicator3-1 libatk1.0-0 libc6 libcairo2 libcups2 libdbus-1-3 libexpat1 libfontconfig1 libgbm1 libgcc1 libglib2.0-0 libgtk-3-0 libnspr4 libnss3 libpango-1.0-0 libpangocairo-1.0-0 libstdc++6 libx11-6 libx11-xcb1 libxcb1 libxcomposite1 libxcursor1 libxdamage1 libxext6 libxfixes3 libxi6 libxrandr2 libxrender1 libxss1 libxtst6 lsb-release wget
RUN apt-get install -y xdg-utils
RUN apt-get clean && rm -rf /var/lib/apt/lists/*
RUN yarn install

CMD ["npm", "start"]