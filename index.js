require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 10000;
const HOST = '0.0.0.0';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Mock briefing data generator - fun, AI-style responses
function getMockBriefing(topic) {
  const topicName = topic || 'the void';
  const summaries = [
    `Here's the scoop on ${topicName}: a fascinating subject that has puzzled and delighted minds for ages. In essence, it's all about connections, patterns, and the sheer wonder of existence.`,
    `After consulting the neural clouds, here's the brief on ${topicName}: imagine a tapestry of ideas, each thread weaving into the next. That's ${topicName} in a nutshell—complex, beautiful, and ever-evolving.`,
    `*adjusts digital monocle* ${topicName}, you say? A classic! Think of it as the universe's way of saying "hold my cosmic beverage" while it does something unexpectedly cool.`,
  ];
  const funFacts = [
    `Did you know? ${topicName} was once considered impossible until someone tried anyway. Classic human move.`,
    `Fun fact: The average person thinks about ${topicName} at least once per day. You're not alone in the rabbit hole.`,
    `Here's a tidbit that'll blow your mind: ${topicName} shares 47% of its conceptual DNA with things you already love. Synergy!`,
  ];
  const relatedTopics = [
    'neural networks',
    'quantum coffee',
    'recursive curiosity',
    'the meaning of 42',
    'cosmic background hum',
  ];

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  return {
    topic: topicName,
    summary: pick(summaries),
    fun_fact: pick(funFacts),
    related_topics: relatedTopics.sort(() => Math.random() - 0.5).slice(0, 3),
    generated_at: new Date().toISOString(),
  };
}

app.get('/briefing', (req, res) => {
  const topic = req.query.topic || 'general knowledge';
  const briefing = getMockBriefing(topic);
  res.json(briefing);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
