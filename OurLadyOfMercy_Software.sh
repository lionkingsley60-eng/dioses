#!/bin/bash
echo "========================================================="
echo "  OUR LADY OF MERCY CATHOLIC CHURCH - SOFTWARE LAUNCHER"
echo "  Maintained for Parish Priest Rev. Fr. Oscar"
echo "========================================================="

# Start Node server
node server.js &
SERVER_PID=$!

sleep 2

# Launch in browser or app mode
if command -v google-chrome &> /dev/null; then
    google-chrome --app="http://localhost:3000" &
elif command -v open &> /dev/null; then
    open "http://localhost:3000"
else
    xdg-open "http://localhost:3000" &
fi

echo "Software launched! Press [CTRL+C] to shut down church server."
wait $SERVER_PID
