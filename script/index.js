const axios = require('axios');
const { parse } = require('./parse')
const { BASE_URL } = require('./base')
const { save } = require('./save')

const instance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36',
    'Accept': '*/*',
    'Cache-Control': 'no-cache'
  }
});

async function run(since, language) {
  let reqPath = `/trending${language == 'all' ? '' : ('/' + language)}`
  if (since !== 'daily') reqPath += `?since=${since}`
  const { data } = await instance.get(reqPath);
  await save(parse(data), since, language)
};

(async () => {
  for (const since of ['daily', 'weekly', 'monthly']) {
    try {
      console.log(`fetching all (${since})...`);
      await run(since, 'all');
      console.log(`${since} done`);
    } catch (error) {
      console.error(`Error ${since}:`, error.message);
    }
  }
  console.log('ALL COMPLETE');
})();
