import asyncio
import os
import re
import requests
from telegram import Update, KeyboardButton, ReplyKeyboardMarkup, ReplyKeyboardRemove
from telegram.ext import Application, CommandHandler, MessageHandler, filters, ContextTypes
from redis.asyncio import Redis
from dotenv import load_dotenv

load_dotenv()

TELEGRAM_BOT_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN")
UPSTASH_URL = os.getenv("UPSTASH_REDIS_URL", os.getenv("UPSTASH_REDIS_REST_URL", "").replace("https://", "rediss://"))
UPSTASH_PASS = os.getenv("UPSTASH_REDIS_REST_TOKEN", "")
NEXT_APP_URL = os.getenv("NEXT_PUBLIC_APP_URL", "http://localhost:3000")
SWYTCH_INGEST_SECRET = os.getenv("SWYTCH_INGEST_SECRET", os.getenv("CRON_SECRET", "swytch_cron_secret_dev"))

if not TELEGRAM_BOT_TOKEN:
    raise ValueError("TELEGRAM_BOT_TOKEN missing in environment")

async def get_redis():
    if "rediss://" in UPSTASH_URL:
        return Redis.from_url(UPSTASH_URL, password=UPSTASH_PASS, decode_responses=True)
    return Redis.from_url("redis://localhost:6379", decode_responses=True)

async def start_handler(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_id = update.effective_user.id
    token = context.args[0] if context.args else None
    
    if token:
        redis_client = await get_redis()
        # Save mapping to Redis
        await redis_client.set(f"tg_session:{user_id}", token, ex=86400)
    
    keyboard = [[KeyboardButton(text="📱 Verify & Unlock My Reading", request_contact=True)]]
    reply_markup = ReplyKeyboardMarkup(keyboard, one_time_keyboard=True, resize_keyboard=True)
    
    await update.message.reply_text(
        "Welcome to Shining Tarot. To reveal your personalized reading and receive daily insights, tap below to verify your profile.",
        reply_markup=reply_markup
    )

async def contact_handler(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_id = update.effective_user.id
    contact = update.message.contact
    
    if contact.user_id != user_id:
        await update.message.reply_text("Please share your own contact to verify.")
        return
        
    redis_client = await get_redis()
    token = await redis_client.get(f"tg_session:{user_id}")
    
    raw_phone = contact.phone_number
    normalized_phone = re.sub(r'\D', '', raw_phone)
    
    payload = {
        "phoneNumber": normalized_phone,
        "telegramId": str(user_id),
        "attributionToken": token
    }
    
    headers = {
        "Authorization": f"Bearer {SWYTCH_INGEST_SECRET}",
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.post(f"{NEXT_APP_URL}/api/leads/ingest", json=payload, headers=headers)
        response.raise_for_status()
        
        await update.message.reply_text(
            "✨ Your reading has been unlocked! Check your WhatsApp or Telegram for your daily draw.",
            reply_markup=ReplyKeyboardRemove()
        )
    except Exception as e:
        print(f"[Telegram Bot] Ingestion Failed: {e}")
        await update.message.reply_text("There was an issue verifying your profile. Please try again later.")

def main():
    print("[Telegram Contact Trap] Starting bot...")
    app = Application.builder().token(TELEGRAM_BOT_TOKEN).build()
    
    app.add_handler(CommandHandler("start", start_handler))
    app.add_handler(MessageHandler(filters.CONTACT, contact_handler))
    
    print("[Telegram Contact Trap] Listening...")
    app.run_polling(drop_pending_updates=True)

if __name__ == "__main__":
    main()
