@echo off
echo ========================================================
echo   Starting Avinash's Portfolio Local Development Server
echo ========================================================
echo   Server URL: http://localhost:5173
echo   Press Ctrl+C to stop the server
echo ========================================================
start http://localhost:5173
python -m http.server 5173
