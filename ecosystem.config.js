module.exports = {
    apps: [
      {
        name: "map-proxy",
        script: "./server.js",
  
        instances: 1,
        exec_mode: "fork",
  
        autorestart: true,
        watch: false,
  
        max_memory_restart: "500M",
  
        env: {
          NODE_ENV: "production",
          PORT: 7101,
        },
  
        log_date_format: "YYYY-MM-DD HH:mm:ss",
  
        error_file: "./logs/error.log",
        out_file: "./logs/out.log",
        merge_logs: true,
      },
    ],
  };