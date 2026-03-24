const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 간단한 메시지 API
app.get('/api/hello', (req, res) => {
  res.json({ message: '안녕하세요! 백엔드 서버입니다 👋', time: new Date().toLocaleString('ko-KR') });
});

// 메시지 에코 API
app.post('/api/echo', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: '텍스트를 입력해주세요.' });
  res.json({ echo: `서버 응답: ${text}` });
});

app.listen(PORT, () => {
  console.log(`✅ 서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});
