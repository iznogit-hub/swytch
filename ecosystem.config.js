module.exports = {
  apps: [
    {
      name: "loyalties-web",
      script: "npm",
      args: "start",
      exec_mode: "cluster",
      instances: "max",
      env: {
        NODE_ENV: "production",
      }
    },
    {
      name: "firehose-agent",
      script: "./scripts/python/firehose_streamer.py",
      interpreter: "python3",
      max_restarts: 10,
      restart_delay: 4000,
      env: {
        PYTHONUNBUFFERED: "1",
      }
    },
    {
      name: "stealth-actuator",
      script: "./scripts/python/stealth_actuator.py",
      interpreter: "python3",
      max_restarts: 10,
      restart_delay: 5000,
      env: {
        PYTHONUNBUFFERED: "1",
        PLAYWRIGHT_HEADLESS: "true",
      }
    },
    {
      name: "telegram-trap",
      script: "./scripts/python/telegram_bot.py",
      interpreter: "python3",
      max_restarts: 10,
      restart_delay: 4000,
      env: {
        PYTHONUNBUFFERED: "1",
      }
    }
  ]
};
