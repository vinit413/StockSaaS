import { Telegraf } from 'telegraf';

// Your bot token
const BOT_TOKEN = '8968698580:AAESaIknc_3H6_oi9PBAfbhHegfhouWNXJU';

const bot = new Telegraf(BOT_TOKEN);

// Start command
bot.start((ctx) => {
  ctx.reply('📈 Welcome to Stock AI Advisor!\n\nSend me a stock symbol (like AAPL, TSLA, NIFTY) to analyze!\n\nOr send /help for commands.');
});

// Help command
bot.help((ctx) => {
  ctx.reply('📋 Commands:\n/start - Start bot\n/analyze <symbol> - Analyze stock\n/chart - Upload chart image\n/premium - View plans');
});

// Analyze command
bot.command('analyze', async (ctx) => {
  const symbol = ctx.message.text.split(' ')[1]?.toUpperCase();
  
  if (!symbol) {
    ctx.reply('❌ Please provide a stock symbol!\nExample: /analyze AAPL');
    return;
  }

  // Simulated analysis (replace with real API)
  const signals = {
    BUY: { action: 'BUY', confidence: 75, target: '₹150', stopLoss: '₹120' },
    SELL: { action: 'SELL', confidence: 65, target: '₹90', stopLoss: '₹110' },
    HOLD: { action: 'HOLD', confidence: 55, target: '₹100', stopLoss: '₹95' }
  };
  
  const randomSignal = signals[Object.keys(signals)[Math.floor(Math.random() * 3)] as keyof typeof signals];
  
  ctx.reply(`📊 *${symbol} Analysis*\n\n🎯 Signal: *${randomSignal.action}*\n✅ Confidence: ${randomSignal.confidence}%\n🎯 Target: ${randomSignal.target}\n🛡️ Stop Loss: ${randomSignal.stopLoss}`, {
    parse_mode: 'Markdown'
  });
});

// Premium command
bot.command('premium', (ctx) => {
  ctx.reply('💰 Plans:\n\n🆓 Free: 5/day\n💎 Pro: ₹799/mo - Unlimited\n👑 Elite: ₹2499/mo - API\n\nPayment coming June 1st!');
});

// Handle text (general)
bot.on('text', async (ctx) => {
  const text = ctx.message.text;
  
  if (text.startsWith('/')) return;
  
  // Analyze any stock symbol
  const symbol = text.toUpperCase();
  
  // Simulated analysis
  const randomSignal = Math.random();
  const signal = randomSignal < 0.4 ? 'BUY' : randomSignal < 0.7 ? 'SELL' : 'HOLD';
  const confidence = Math.floor(Math.random() * 30 + 70);
  
  ctx.reply(`📊 *${symbol} Analysis*\n\n🎯 Signal: *${signal}*\n✅ Confidence: ${confidence}%`, {
    parse_mode: 'Markdown'
  });
});

// Error handler
bot.catch((err, ctx) => {
  console.error('Bot error:', err);
  ctx.reply('❌ Something went wrong. Try again!');
});

// Start bot (for local testing)
console.log('🤖 Bot code ready!');
console.log('To run locally: npm run bot');
console.log('For Production: Use Telegram Webhooks');

export default bot;