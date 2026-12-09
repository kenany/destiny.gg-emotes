'use strict';
const get = require('simple-get');
const process = require('node:process');

const opts = {
  url: 'https://cdn.destiny.gg/emotes/emotes.json',
  json: true,
};

get.concat(opts, (error, _res, data) => {
  if (error) {
    throw error;
  }

  process.stdout.write(
    `${JSON.stringify(
      data.map((emote) => emote.prefix),
      null,
      2
    )}\n`
  );
});
