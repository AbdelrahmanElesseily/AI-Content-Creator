@echo off
echo.
echo  ================================
echo   AI Content Creator - Backend
echo  ================================
echo.
echo  Starting LangGraph on port 8100...
echo.

call venv\Scripts\activate
langgraph dev --port 8100
