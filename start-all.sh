#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Starting Elevate Project Services...${NC}\n"

# Start Backend
echo -e "${GREEN}Starting Backend (Port 5001)...${NC}"
cd "/Users/kanish/Downloads/elevate project/backend"
npm run dev > backend.log 2>&1 &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"

# Wait a bit for backend to start
sleep 3

# Start Admin
echo -e "${GREEN}Starting Admin Panel (Port 5174)...${NC}"
cd "/Users/kanish/Downloads/elevate project/admin"
npm run dev > admin.log 2>&1 &
ADMIN_PID=$!
echo "Admin PID: $ADMIN_PID"

# Wait a bit
sleep 2

# Start Frontend
echo -e "${GREEN}Starting Frontend (Port 5173)...${NC}"
cd "/Users/kanish/Downloads/elevate project/frontend"
npm run dev > frontend.log 2>&1 &
FRONTEND_PID=$!
echo "Frontend PID: $FRONTEND_PID"

echo -e "\n${BLUE}✅ All services started!${NC}\n"
echo "Backend:  http://localhost:5001/api/health"
echo "Admin:    http://localhost:5174"
echo "Frontend: http://localhost:5173"
echo ""
echo "Logs:"
echo "  Backend:  tail -f backend.log"
echo "  Admin:    tail -f admin.log"
echo "  Frontend: tail -f frontend.log"
echo ""
echo "To stop all services, run: kill $BACKEND_PID $ADMIN_PID $FRONTEND_PID"
echo ""
echo "Press Ctrl+C to stop monitoring..."

# Keep script running
wait
