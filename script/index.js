const axios = require('axios');
const { parse } = require('./parse')
const { BASE_URL } = require('./base')
const { save } = require('./save')

const instance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Host': 'github.com',
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36',
    'Accept': '*/*',
    'Accept-Encoding': 'gzip, deflate, br',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  }
});

async function run(since = 'daily', language = 'all') {
  let reqPath = `/trending${language == 'all' ? '' : ('/' + language)}`
  if (since !== 'daily') reqPath += `?since=${since}`
  const { data } = await instance.get(reqPath);
  await save(parse(data), since, language)
};

// 热门语言列表（可按需增减）
const LANGUAGES = [
  'python', 'javascript', 'typescript', 'rust', 'go',
  'java', 'c++', 'c', 'c#', 'shell',
  'vue', 'html', 'css', 'php', 'ruby',
  'swift', 'kotlin', 'dart', 'lua', 'jupyter-notebook'
];

(async () => {
  try {
    console.log('fetching all languages...');
    await run('daily', 'all')
    await run('weekly', 'all')
    await run('monthly', 'all')
    console.log('all done');
  } catch (error) {
    console.error('Error language all:', error.message);
  }

  for (const lang of LANGUAGES) {
    try {
      console.log(`fetching ${lang}...`);
      await run('daily', lang)
      await run('weekly', lang)
      await run('monthly', lang)
      console.log(`${lang} done`);
    } catch (error) {
      console.error(`Error language ${lang}:`, error.message);
    }
  }
  console.log('ALL COMPLETE');
})();
